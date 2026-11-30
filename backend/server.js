const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const crypto = require('crypto');
const express = require('express');
const bcrypt = require('bcryptjs');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { path: '/api/sync' });

const PORT = process.env.PORT || 3000;
const REAL_PASS_HASH = process.env.REAL_PASS_HASH || '';
// --- Self-hosted coturn ---
const TURN_SECRET = process.env.TURN_SECRET || '';
const TURN_HOST = process.env.TURN_HOST || '141.148.243.201';
const TURN_PORT = parseInt(process.env.TURN_PORT || '3478', 10);
const TURN_TLS_PORT = parseInt(process.env.TURN_TLS_PORT || '5349', 10);
const TURN_REALM = process.env.TURN_REALM || 'silly-goober.turn';
const TURN_TTL = parseInt(process.env.TURN_TTL || '3600', 10);
// turns:// is opt-in: coturn will not open its TLS listener without
// cert=/pkey= in turnserver.conf, so advertising it by default would hand
// the browser an endpoint where every candidate silently fails.
const TURN_TLS_ENABLED = process.env.TURN_TLS === '1';
// TURN over TCP/443 disguises the traffic as HTTPS by port, which gets
// through networks that block UDP VoIP. Set TURN_TCP443=0 to drop it.
const TURN_TCP443 = process.env.TURN_TCP443 !== '0';

const { buildIceServers, makeTurnCredentials } = require('./turn');
const { runTurnSelfTest } = require('./turn-selftest');
const { runTurnTcpTest } = require('./turn-selftest-tcp');
const metered = require('./metered');
// TEMPORARY: prefer Metered while we chase the Saudi-network problem.
// Set PREFER_METERED=0 to go straight back to our own coturn.
const PREFER_METERED = process.env.PREFER_METERED !== '0';
const chat = require('./chat');
const CHAT_ENABLED = !!process.env.CHAT_API_SECRET;
const birthday = require('./birthday');

const ROOM = 'call';
const TOKEN_TTL_MS = 5 * 60 * 1000;

// token -> { expires }
const tokens = new Map();

// socket.id -> { name }
const presence = new Map();
// Ordered set of socket ids currently allowed in the call slot (max 2)
const callParticipants = new Set();

function sanitizeName(raw) {
  if (typeof raw !== 'string') return 'Guest';
  var s = raw.trim().replace(/[\r\n\t]/g, '').slice(0, 24);
  return s || 'Guest';
}

function broadcastPresence() {
  const peers = [];
  for (const [id] of io.sockets.sockets) {
    const info = presence.get(id) || {};
    peers.push({
      id,
      name: info.name || 'Guest',
      isParticipant: callParticipants.has(id)
    });
  }
  io.emit('presence', { peers });
}

function tryPromoteObserver() {
  if (callParticipants.size >= 2) return;
  for (const [id, sock] of io.sockets.sockets) {
    if (callParticipants.size >= 2) break;
    if (!callParticipants.has(id)) {
      callParticipants.add(id);
      sock.join(ROOM);
      sock.emit('role-assigned', { role: 'participant' });
      console.log('[sig] promoted observer -> participant id=%s', id);
    }
  }
}

// crude per-IP throttle for unlock attempts
const attempts = new Map(); // ip -> { count, lockUntil }
const MAX_ATTEMPTS = 8;
const LOCK_MS = 60 * 1000;

function cleanupTokens() {
  const now = Date.now();
  for (const [t, v] of tokens) {
    if (v.expires < now) tokens.delete(t);
  }
}
setInterval(cleanupTokens, 60 * 1000).unref();

app.use(express.json());

// The photo folder lives under frontend/, so express.static below would hand
// it to anyone who guessed a filename - no passphrase needed. These are
// pictures of the two people this site exists to hide, which makes them the
// most sensitive bytes we serve. Dead-end the public path and serve them only
// from the token-gated /api/photo route further down.
app.use('/pibbles', (req, res) => res.status(404).end());

app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.get('/health', (req, res) => res.status(200).send('ok'));

app.post('/api/search', (req, res) => {
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const rec = attempts.get(ip) || { count: 0, lockUntil: 0 };

  console.log('[search] hit ip=%s hasRealHash=%s', ip, !!REAL_PASS_HASH);

  if (rec.lockUntil > now) {
    console.log('[search] throttled ip=%s', ip);
    return res.status(429).json({ ok: false });
  }

  const passphrase = (req.body && req.body.q) || '';
  if (typeof passphrase !== 'string' || !passphrase) {
    console.log('[search] bad body ip=%s', ip);
    return res.status(400).json({ ok: false });
  }

  const isReal = REAL_PASS_HASH && bcrypt.compareSync(passphrase, REAL_PASS_HASH);
  console.log('[search] result ip=%s match=%s', ip, isReal);

  if (!isReal) {
    rec.count += 1;
    if (rec.count >= MAX_ATTEMPTS) {
      rec.lockUntil = now + LOCK_MS;
      rec.count = 0;
    }
    attempts.set(ip, rec);
    // small delay to slow down brute-forcing; no info leaked in the response
    return setTimeout(() => res.json({ ok: false }), 300);
  }

  attempts.delete(ip);

  const token = crypto.randomBytes(24).toString('hex');
  tokens.set(token, { expires: now + TOKEN_TTL_MS });
  return res.json({ ok: true, view: 'workspace', key: token });
});

function tokenFromReq(req) {
  var h = req.headers['authorization'] || '';
  if (h.slice(0, 7).toLowerCase() === 'bearer ') return h.slice(7);
  return (req.body && req.body.token) || '';
}

// ---------------------------------------------------------------------------
// TURN credentials: generated locally with HMAC-SHA1 against our own coturn
// server's static-auth-secret. No third-party API call, no network dependency
// in the hot path, and the shared secret never leaves this process.
// ---------------------------------------------------------------------------

// Public STUN kept only as a discovery aid; it can never relay, so it is not
// a substitute for our TURN server on strict NATs.
const PUBLIC_STUN = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' }
];

async function getIceServers(logPrefix, label) {
  // Metered first while PREFER_METERED is on; it can offer turns: on 443
  // with a browser-trusted cert, which our coturn cannot.
  if (PREFER_METERED && metered.configured()) {
    const m = await metered.getIceServers(logPrefix + '[metered]');
    if (m) return { iceServers: m, source: 'metered' };
    console.log('%s metered failed - falling back to self-hosted coturn', logPrefix);
  }

  if (!TURN_SECRET) {
    console.log('%s TURN_SECRET is UNSET - serving public STUN only. Calls across strict NATs WILL fail.', logPrefix);
    return { iceServers: PUBLIC_STUN, source: 'stun-only' };
  }

  const built = buildIceServers({
    host: TURN_HOST,
    port: TURN_PORT,
    tlsPort: TURN_TLS_PORT,
    tlsEnabled: TURN_TLS_ENABLED,
    secret: TURN_SECRET,
    ttlSeconds: TURN_TTL,
    label: label || 'user',
    tcp443: TURN_TCP443
  });

  // Public STUN appended after our own server: harmless, and gives the browser
  // a second opinion on its reflexive address.
  const iceServers = built.iceServers.concat(PUBLIC_STUN);
  console.log('%s issued creds host=%s ttl=%ds expires=%d tls=%s',
    logPrefix, TURN_HOST, TURN_TTL, built.expiresAt, TURN_TLS_ENABLED);
  return { iceServers, source: 'self-hosted-coturn', expiresAt: built.expiresAt };
}


app.post('/api/session', async (req, res) => {
  const token = tokenFromReq(req);
  const rec = token && tokens.get(token);
  if (!rec || rec.expires < Date.now()) {
    return res.status(401).json({ ok: false });
  }

  // Credentials are derived per-request and expire on their own, so there is
  // nothing to cache and no upstream API that can rate-limit or go down.
  const result = await getIceServers('[ice]', 'web');
  console.log('[ice] serving source=%s servers=%d', result.source, result.iceServers.length);
  res.json({
    ok: true,
    iceServers: result.iceServers,
    source: result.source,
    expiresAt: result.expiresAt
  });
});

// Room decoration, fetched once when the workspace opens. Deliberately NOT
// folded into /api/session: that route issues TURN credentials and may call
// an upstream API, so it is only ever hit when a call actually needs it.
// This one is a token check and a cached readdir.
app.post('/api/room', (req, res) => {
  if (!requireSession(req, res)) return;
  res.json({ ok: true, birthday: birthday.clientConfig() });
});

// Birthday photos. Same shape as /api/media: the token comes as a query
// param because <img> cannot send an Authorization header. The name is
// matched against the directory listing rather than joined onto a path, so
// traversal has nothing to hit.
app.get('/api/photo/:name', (req, res) => {
  const token = req.query.k || '';
  const rec = token && tokens.get(token);
  if (!rec || rec.expires < Date.now()) return res.status(404).end();
  if (!birthday.isActive()) return res.status(404).end();
  const hit = birthday.resolvePhoto(req.params.name);
  if (!hit) return res.status(404).end();
  res.set('Content-Type', hit.contentType);
  res.set('Cache-Control', 'private, max-age=86400');
  res.sendFile(hit.file, (err) => {
    if (err && !res.headersSent) res.status(404).end();
  });
});

// --- Chat (history + media proxied through here) ---------------------------
// The browser never talks to the VM directly: we re-check the caller's own
// session token, then use CHAT_API_SECRET on their behalf. That keeps the
// shared secret server-side and means media URLs need no credentials.

function requireSession(req, res) {
  const token = tokenFromReq(req);
  const rec = token && tokens.get(token);
  if (!rec || rec.expires < Date.now()) {
    res.status(401).json({ ok: false });
    return null;
  }
  return rec;
}

app.post('/api/history', async (req, res) => {
  if (!requireSession(req, res)) return;
  if (!CHAT_ENABLED) return res.json({ ok: true, messages: [], disabled: true });
  try {
    const data = await chat.getHistory(500);
    res.json({ ok: true, messages: data.messages || [] });
  } catch (err) {
    console.log('[chat] history failed: %s', err && err.message);
    res.status(502).json({ ok: false, error: 'history unavailable' });
  }
});

// Media proxy. Token comes as a query param because <img>/<audio> cannot
// send an Authorization header.
app.get('/api/media/:id', async (req, res) => {
  const token = req.query.k || '';
  const rec = token && tokens.get(token);
  if (!rec || rec.expires < Date.now()) return res.status(401).end();
  if (!CHAT_ENABLED) return res.status(404).end();
  try {
    const out = await chat.fetchMedia(req.params.id);
    res.set('Content-Type', out.contentType || 'application/octet-stream');
    res.set('Cache-Control', 'private, max-age=31536000');
    res.send(out.buffer);
  } catch (err) {
    console.log('[chat] media fetch failed: %s', err && err.message);
    res.status(404).end();
  }
});

// Media upload: raw body, already compressed client-side.
app.post('/api/media', express.raw({ type: '*/*', limit: '12mb' }), async (req, res) => {
  if (!requireSession(req, res)) return;
  if (!CHAT_ENABLED) return res.status(503).json({ ok: false });
  const sender = String(req.query.sender || '').toLowerCase();
  const kind = String(req.query.kind || '');
  const mime = String(req.query.mime || 'application/octet-stream');
  if (['seb', 'hala'].indexOf(sender) === -1 || ['image', 'audio'].indexOf(kind) === -1) {
    return res.status(400).json({ ok: false, error: 'bad sender/kind' });
  }
  try {
    const saved = await chat.uploadMedia(sender, kind, mime, req.body);
    // Push to both participants immediately, same as a text message.
    io.to(ROOM).emit('chat-message', saved.message);
    res.json({ ok: true, message: saved.message });
  } catch (err) {
    console.log('[chat] upload failed: %s', err && err.message);
    res.status(502).json({ ok: false, error: 'upload failed' });
  }
});

// --- Signaling ---

io.use((socket, next) => {
  const token = socket.handshake.auth && socket.handshake.auth.token;
  const rec = token && tokens.get(token);
  if (!rec || rec.expires < Date.now()) {
    return next(new Error('unauthorized'));
  }
  next();
});

function assertParticipant(socket) {
  return callParticipants.has(socket.id);
}

io.on('connection', (socket) => {
  const isParticipant = callParticipants.size < 2;
  if (isParticipant) {
    callParticipants.add(socket.id);
    socket.join(ROOM);
    socket.to(ROOM).emit('peer-joined');
  }
  socket.emit('role-assigned', { role: isParticipant ? 'participant' : 'observer' });
  console.log('[sig] connect id=%s role=%s participants=%d', socket.id,
    isParticipant ? 'participant' : 'observer', callParticipants.size);

  // Drop any other socket already claiming this identity, and free its slot.
  // A phone that locks, a refresh, or a dropped network leaves a socket the
  // server has not noticed is dead yet; without this the room fills up with
  // two copies of the same person and no call can be placed.
  function evictOtherSessionsNamed(name, keepId, reason) {
    const wanted = String(name || '').trim().toLowerCase();
    if (!wanted) return 0;
    let evicted = 0;
    for (const [id, info] of Array.from(presence.entries())) {
      if (id === keepId) continue;
      if (String(info.name || '').trim().toLowerCase() !== wanted) continue;

      console.log('[sig] evicting stale session id=%s name=%s (%s)', id, info.name, reason);
      // Remove from tracking BEFORE disconnecting. The stale socket's own
      // disconnect handler then sees wasParticipant=false and will not fire
      // a spurious peer-left at the peer who is still here.
      presence.delete(id);
      callParticipants.delete(id);
      const stale = io.sockets.sockets.get(id);
      if (stale) {
        stale.emit('session-replaced', { reason: reason });
        try { stale.leave(ROOM); } catch (e) {}
        stale.disconnect(true);
      }
      evicted++;
    }
    return evicted;
  }

  socket.on('hello', (payload) => {
    const name = sanitizeName(payload && payload.name);
    console.log('[sig] hello from=%s name=%s', socket.id, name);

    const evicted = evictOtherSessionsNamed(name, socket.id, 'replaced by a newer session');
    presence.set(socket.id, { name });

    // If evicting freed a slot - or we arrived as an observer because the
    // stale copy was holding one - claim it now.
    if (!callParticipants.has(socket.id) && callParticipants.size < 2) {
      callParticipants.add(socket.id);
      socket.join(ROOM);
      socket.emit('role-assigned', { role: 'participant' });
      console.log('[sig] %s took a participant slot after %d eviction(s)', socket.id, evicted);
    }

    broadcastPresence();
  });

  // Manual safety net for a session the automatic takeover did not catch.
  socket.on('kick', (payload) => {
    const targetId = payload && payload.id;
    if (!targetId || targetId === socket.id) return;
    const target = io.sockets.sockets.get(targetId);
    const info = presence.get(targetId) || {};
    console.log('[sig] kick requested by=%s target=%s name=%s', socket.id, targetId, info.name);
    presence.delete(targetId);
    callParticipants.delete(targetId);
    if (target) {
      target.emit('session-replaced', { reason: 'removed by the other participant' });
      try { target.leave(ROOM); } catch (e) {}
      target.disconnect(true);
    }
    tryPromoteObserver();
    broadcastPresence();
  });

  // Per-call outcome reporting. This is what tells us, after the fact,
  // whether a call went direct or through the relay - the question the
  // coturn logs could not answer.
  socket.on('call-stats', (payload) => {
    if (!assertParticipant(socket)) return;
    const info = presence.get(socket.id) || {};
    const who = info.name || socket.id;
    const p = payload || {};

    if (p.kind === 'selected-pair' && p.pair) {
      const pr = p.pair;
      const viaRelay = pr.localType === 'relay' || pr.remoteType === 'relay';
      console.log('[stats] %s role=%s PAIR %s/%s proto=%s%s %s -> %s rtt=%s iceSource=%s %s',
        who, p.role,
        pr.localType, pr.remoteType,
        pr.protocol,
        pr.relayProtocol ? '(' + pr.relayProtocol + ')' : '',
        pr.localAddress || '?', pr.remoteAddress || '?',
        pr.rtt != null ? (Math.round(pr.rtt * 1000) + 'ms') : '?',
        p.iceSource,
        viaRelay ? '*** VIA RELAY ***' : '(direct)');
    } else if (p.kind === 'ice-outcome') {
      console.log('[stats] %s role=%s ICE OUTCOME=%s connectionState=%s iceSource=%s',
        who, p.role, p.outcome, p.connectionState, p.iceSource);
    }
  });

  socket.on('media-state', (payload) => {
    if (!assertParticipant(socket)) return;
    socket.to(ROOM).emit('media-state', payload);
  });

  // Which of a peer's streams is a screen share. Stream ids are the only
  // handle both sides agree on, so the sharer announces its id here and
  // the receiver routes that stream to the screen tile.
  socket.on('screen-share', (payload) => {
    if (!assertParticipant(socket)) return;
    const on = !!(payload && payload.on);
    socket.to(ROOM).emit('screen-share', {
      on,
      streamId: on ? String((payload && payload.streamId) || '').slice(0, 128) : null,
      audio: !!(payload && payload.audio)
    });
  });

  // Typing indicator. Deliberately not persisted - it is ephemeral by
  // nature and storing it would only add writes for nothing.
  socket.on('chat-typing', (payload) => {
    if (!assertParticipant(socket)) return;
    socket.to(ROOM).emit('chat-typing', {
      sender: String((payload && payload.sender) || '').slice(0, 32),
      typing: !!(payload && payload.typing)
    });
  });

  // Read receipts: the reader reports the newest message timestamp it has
  // actually seen, and the sender marks everything up to it.
  socket.on('chat-seen', (payload) => {
    if (!assertParticipant(socket)) return;
    socket.to(ROOM).emit('chat-seen', {
      sender: String((payload && payload.sender) || '').slice(0, 32),
      upTo: Number(payload && payload.upTo) || 0
    });
  });

  // Birthday confetti sent to the other person. Carries no payload worth
  // validating beyond the sender's name, and is rate-limited client-side;
  // worst case here is a peer seeing confetti twice.
  socket.on('party', () => {
    if (!assertParticipant(socket)) return;
    if (!birthday.isActive()) return;
    const info = presence.get(socket.id) || {};
    socket.to(ROOM).emit('party', { fromName: info.name || 'Peer' });
  });

  socket.on('signal', (payload) => {
    if (!assertParticipant(socket)) return;
    console.log('[sig] relay signal type=%s from=%s', payload && payload.type, socket.id);
    socket.to(ROOM).emit('signal', payload);
  });

  socket.on('call-request', () => {
    if (!assertParticipant(socket)) return;
    console.log('[sig] relay call-request from=%s', socket.id);
    socket.to(ROOM).emit('call-request', { fromId: socket.id });
  });

  socket.on('call-accept', () => {
    if (!assertParticipant(socket)) return;
    console.log('[sig] relay call-accept from=%s', socket.id);
    socket.to(ROOM).emit('call-accept');
  });

  socket.on('call-decline', () => {
    if (!assertParticipant(socket)) return;
    console.log('[sig] relay call-decline from=%s', socket.id);
    socket.to(ROOM).emit('call-decline');
  });

  socket.on('call-end', () => {
    if (!assertParticipant(socket)) return;
    const info = presence.get(socket.id) || {};
    console.log('[sig] relay call-end from=%s name=%s', socket.id, info.name);
    // Carry the ender's name so the remaining peer can say who hung up.
    socket.to(ROOM).emit('call-end', { fromName: info.name || 'Peer' });
  });

  // Chat: relay to the room immediately, persist in parallel. The relay is
  // not blocked on the VM write, so a slow or down chat API degrades to
  // "message delivered live but not stored" rather than breaking chat.
  socket.on('chat-send', async (payload) => {
    const info = presence.get(socket.id) || {};
    const sender = String((payload && payload.sender) || info.name || '').toLowerCase();
    const text = String((payload && payload.text) || '').slice(0, 4000);
    if (['seb', 'hala'].indexOf(sender) === -1 || !text) return;

    const msg = { sender: sender, type: 'text', content: text, mime: null, timestamp: Date.now() };
    // Echo the sender's own correlation id so their optimistic bubble can be
    // matched exactly. Clock skew makes timestamps useless for this.
    const cid = payload && payload.cid ? String(payload.cid).slice(0, 64) : null;
    io.to(ROOM).emit('chat-message', Object.assign({ cid: cid }, msg));

    if (!CHAT_ENABLED) return;
    try {
      const saved = await chat.saveMessage(msg);
      // Tell clients the authoritative id so they can de-duplicate.
      if (saved && saved.message) io.to(ROOM).emit('chat-stored', Object.assign({ cid: cid }, saved.message));
    } catch (err) {
      console.log('[chat] persist failed: %s', err && err.message);
      io.to(ROOM).emit('chat-store-failed', { cid: cid, timestamp: msg.timestamp });
    }
  });

  socket.on('disconnect', () => {
    const wasParticipant = callParticipants.has(socket.id);
    // Capture the name BEFORE deleting from presence, so the remaining
    // peer can be told who actually left rather than a generic "Peer".
    const leaverInfo = presence.get(socket.id) || {};
    const leaverName = leaverInfo.name || 'Peer';
    console.log('[sig] disconnect id=%s name=%s wasParticipant=%s', socket.id, leaverName, wasParticipant);
    callParticipants.delete(socket.id);
    presence.delete(socket.id);
    // Only notify peer-left to the *other* participant (avoids peer-left
    // storms into the room from observer disconnects).
    if (wasParticipant) socket.to(ROOM).emit('peer-left', { fromName: leaverName });
    // Auto-promote any waiting observer into the freed slot.
    if (wasParticipant) tryPromoteObserver();
    broadcastPresence();
  });

  // Emit a presence snapshot to the newly-joined socket right away so it
  // sees who's already here, even before the peer says hello again.
  broadcastPresence();
});

server.listen(PORT, () => {
  console.log('listening on ' + PORT);
  console.log('[startup] env presence: REAL_PASS_HASH=%s TURN_SECRET=%s TURN_HOST=%s:%d realm=%s tls=%s',
    REAL_PASS_HASH ? '(set len=' + REAL_PASS_HASH.length + ')' : '(UNSET)',
    TURN_SECRET ? '(set len=' + TURN_SECRET.length + ')' : '(UNSET)',
    TURN_HOST, TURN_PORT, TURN_REALM, TURN_TLS_ENABLED
  );

  console.log('[startup] ICE preference: %s (metered configured=%s app=%s secretKey=%s)',
    PREFER_METERED && metered.configured() ? 'METERED first' : 'self-hosted coturn',
    metered.configured(), metered.APP || '(unset)', metered.hasSecretKey);

  if (PREFER_METERED) {
    // Prove the Metered path works now, not on the first real call.
    getIceServers('[startup-metered]', 'selftest').then((r) => {
      console.log('[startup] ICE source that will be served: %s (%d servers)', r.source, r.iceServers.length);
      if (r.source === 'metered') {
        const hasTls = JSON.stringify(r.iceServers).indexOf('turns:') !== -1;
        console.log('[startup] metered includes turns:// (TLS 443, best vs DPI): %s', hasTls);
      }
    }).catch((e) => console.log('[startup] ICE check threw: %s', e && e.message));
  }

  if (!TURN_SECRET) {
    console.log('[startup] TURN_SECRET is UNSET - coturn fallback unavailable.');
    return;
  }

  // Startup self-test against our own coturn. Unlike the old Metered check
  // (which only proved an HTTP endpoint returned JSON), this speaks real
  // STUN/TURN: a Binding request to prove reachability, then an authenticated
  // Allocate to prove TURN_SECRET actually matches turnserver.conf.
  setTimeout(async () => {
    console.log('[startup] running TURN self-test against %s:%d ...', TURN_HOST, TURN_PORT);
    const creds = makeTurnCredentials(TURN_SECRET, 120, 'startup-selftest');
    const r = await runTurnSelfTest({
      host: TURN_HOST,
      port: TURN_PORT,
      realm: TURN_REALM,
      username: creds.username,
      credential: creds.credential,
      timeoutMs: 6000
    });

    if (r.stun.ok) {
      console.log('[startup-selftest] STUN OK - server sees us as %s', r.stun.mapped);
    } else {
      console.log('[startup-selftest] STUN FAILED - %s', r.stun.error);
      console.log('[startup-selftest] HINT: 3478/udp is not reachable. On Oracle Cloud the VCN Security List / NSG must allow it - the instance firewall alone is not enough.');
    }

    if (r.allocate.ok) {
      console.log('[startup-selftest] TURN ALLOCATE OK - realm=%s relay=%s', r.allocate.challengeRealm, r.allocate.relayed);
    } else if (r.stun.ok) {
      console.log('[startup-selftest] TURN ALLOCATE FAILED - %s', r.allocate.error);
      if (/401/.test(r.allocate.error || '')) {
        console.log('[startup-selftest] HINT: 401 means TURN_SECRET does not match static-auth-secret in /etc/turnserver.conf on the TURN host.');
      }
    }

    // UDP alone is not enough to know the call will work on a restrictive
    // network, so check the TCP paths too.
    for (const tcpPort of TURN_TCP443 ? [TURN_PORT, 443] : [TURN_PORT]) {
      const t = await runTurnTcpTest({
        host: TURN_HOST, port: tcpPort, realm: TURN_REALM,
        username: creds.username, credential: creds.credential, timeoutMs: 8000
      });
      if (t.ok) {
        console.log('[startup-selftest] TCP/%d OK - relay=%s', tcpPort, t.allocate.relayed);
      } else if (!t.tcp.ok) {
        console.log('[startup-selftest] TCP/%d unreachable - %s', tcpPort, t.tcp.error);
        if (tcpPort === 443) {
          console.log('[startup-selftest] HINT: open TCP 443 ingress in the OCI Security List. This is the path that works where UDP VoIP is blocked.');
        }
      } else {
        console.log('[startup-selftest] TCP/%d allocate failed - %s', tcpPort, t.allocate.error);
      }
    }

    console.log('[startup] SELF-TEST %s', r.ok ? 'PASSED - relay is usable' : 'FAILED - see hints above');
  }, 500);
});
