/* ===========================================================================
   Birthday mode.

   Loaded at runtime by workspace.js, and only when the server - after the
   passphrase check - says birthday mode is active. index.html and notes.js
   never reference this file, so the cover page never fetches it and nothing
   about it is visible before unlocking.

   Public surface (everything workspace.js touches):
     window.__birthday.init(opts)   once, after unlock
     window.__birthday.burst(n)     confetti, e.g. when a call connects
     window.__birthday.remotePartyFrom(name)   peer pressed their party button

   To remove the feature: delete this file, birthday.css, backend/birthday.js
   and the blocks marked BIRTHDAY in workspace.js and server.js.
   =========================================================================== */
(function () {
  'use strict';

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {}

  // Where the splash and the confetti canvas are mounted.
  //
  // This MUST be #workspace-view, not <body>. #workspace-view is
  // position:fixed, which makes it a stacking context, so the room's whole
  // z-index ladder (chat 18, incoming 20, lock 200) is scoped INSIDE it
  // while the element itself sits at z-index:auto in the root context.
  // Mounting on <body> put the splash at 19 in the ROOT context - above the
  // entire room - and the incoming-call overlay was then unreachable no
  // matter what number it carried. Measured: its Accept button failed a
  // document.elementsFromPoint hit test, with a photo on top.
  function host() {
    return document.getElementById('workspace-view') || document.body;
  }

  function isPhone() {
    try { return window.matchMedia('(max-width: 640px)').matches; } catch (e) { return false; }
  }

  // Particle budget. Phones get roughly half: these are cheap rectangles, but
  // they are composited over live video, which is the expensive part.
  var MAX_PARTICLES = isPhone() ? 70 : 150;

  var COLORS = ['#eb459e', '#ffd56b', '#8affc1', '#7fb4ff', '#d79bff', '#ff8b6b', '#ffffff'];

  var state = {
    cfg: null,
    token: '',
    sendParty: null,
    canvas: null,
    ctx: null,
    particles: [],
    raf: 0,
    last: 0,
    dpr: 1
  };

  // -------------------------------------------------------------------------
  // Confetti canvas
  // -------------------------------------------------------------------------
  function ensureCanvas() {
    if (state.canvas) return state.canvas;
    var c = document.createElement('canvas');
    c.className = 'bd-canvas';
    c.setAttribute('aria-hidden', 'true');
    host().appendChild(c);
    state.canvas = c;
    state.ctx = c.getContext('2d');
    sizeCanvas();
    window.addEventListener('resize', sizeCanvas);
    try {
      if (screen.orientation && screen.orientation.addEventListener) {
        screen.orientation.addEventListener('change', sizeCanvas);
      }
    } catch (e) {}
    return c;
  }

  function sizeCanvas() {
    if (!state.canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2); // cap: 3x on a phone is wasted fill rate
    state.dpr = dpr;
    state.canvas.width = Math.floor(window.innerWidth * dpr);
    state.canvas.height = Math.floor(window.innerHeight * dpr);
    state.canvas.style.width = window.innerWidth + 'px';
    state.canvas.style.height = window.innerHeight + 'px';
    state.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn(n, originY) {
    var w = window.innerWidth;
    var room = MAX_PARTICLES - state.particles.length;
    if (room <= 0) return;
    n = Math.min(n, room);
    for (var i = 0; i < n; i++) {
      state.particles.push({
        x: Math.random() * w,
        y: (originY == null ? -20 - Math.random() * 120 : originY),
        vx: (Math.random() - 0.5) * 90,
        vy: 60 + Math.random() * 130,
        w: 5 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 7,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        // Sparkles are round and drift slower, so a burst reads as confetti
        // plus glitter rather than one uniform shower.
        sparkle: Math.random() < 0.22,
        life: 0,
        ttl: 3.4 + Math.random() * 2.6
      });
    }
  }

  function step(ts) {
    state.raf = 0;
    var ctx = state.ctx;
    if (!ctx) return;

    var dt = state.last ? Math.min((ts - state.last) / 1000, 0.05) : 0.016;
    state.last = ts;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    var h = window.innerHeight;
    var alive = [];
    for (var i = 0; i < state.particles.length; i++) {
      var p = state.particles[i];
      p.life += dt;
      p.vy += 150 * dt;                 // gravity
      p.vx *= 0.995;                    // air drag
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;

      if (p.y > h + 40 || p.life > p.ttl) continue;
      alive.push(p);

      var fade = p.life > p.ttl - 1 ? Math.max(0, p.ttl - p.life) : 1;
      ctx.globalAlpha = fade;
      ctx.fillStyle = p.color;

      if (p.sparkle) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.w * 0.38, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        // Squashing height by cos() fakes a flake spinning through 3D.
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot)));
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
    state.particles = alive;

    // Stop the loop when there is nothing left to draw rather than spinning a
    // rAF forever: this runs on a phone during a call, on battery.
    if (state.particles.length) {
      state.raf = requestAnimationFrame(step);
    } else {
      state.last = 0;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function run() {
    if (state.raf) return;
    state.last = 0;
    state.raf = requestAnimationFrame(step);
  }

  function burst(n, originY) {
    if (reduceMotion) return;
    ensureCanvas();
    spawn(n || (isPhone() ? 40 : 80), originY);
    run();
  }

  // A hidden tab should not be animating. Pausing also avoids the huge dt
  // spike that a throttled rAF would otherwise hand the physics on return.
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (state.raf) { cancelAnimationFrame(state.raf); state.raf = 0; }
      state.last = 0;
    } else if (state.particles.length) {
      run();
    }
  });

  // -------------------------------------------------------------------------
  // Photos
  // -------------------------------------------------------------------------
  function photoUrl(name) {
    return '/api/photo/' + encodeURIComponent(name) + '?k=' + encodeURIComponent(state.token);
  }

  function makePolaroid(name, index, big) {
    var card = document.createElement('div');
    card.className = 'bd-polaroid';
    // Deterministic tilt per position: random would reshuffle on every
    // re-render and look unstable.
    var rot = ((index * 37) % 13) - 6;
    card.style.setProperty('--bd-rot', rot + 'deg');
    card.style.setProperty('--bd-bob-delay', (index * 230) % 2400 + 'ms');

    var img = document.createElement('img');
    img.alt = '';                       // decorative; the card is the content
    img.loading = big ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', function () { card.classList.add('is-broken'); });
    img.src = photoUrl(name);

    card.appendChild(img);
    return card;
  }

  function buildPhotos(photos) {
    if (!photos || !photos.length) return null;
    var phone = isPhone();
    var wrap = document.createElement('div');

    if (phone) {
      wrap.className = 'bd-carousel';
      // Only the first card is eager; the rest arrive as she swipes.
      photos.forEach(function (n, i) { wrap.appendChild(makePolaroid(n, i, i === 0)); });
    } else {
      wrap.className = 'bd-photos';
      // Cap the collage so a big folder cannot push Enter off the screen.
      photos.slice(0, 10).forEach(function (n, i) { wrap.appendChild(makePolaroid(n, i, i < 4)); });
    }
    return wrap;
  }

  // -------------------------------------------------------------------------
  // Splash
  // -------------------------------------------------------------------------
  var SPLASH_SEEN_KEY = 'notes.ws.seen';   // neutral name, like the rest of the app

  function splashAlreadySeen() {
    try { return sessionStorage.getItem(SPLASH_SEEN_KEY) === '1'; } catch (e) { return false; }
  }
  function markSplashSeen() {
    try { sessionStorage.setItem(SPLASH_SEEN_KEY, '1'); } catch (e) {}
  }

  function buildBalloons(host) {
    if (reduceMotion) return;
    var layer = document.createElement('div');
    layer.className = 'bd-balloons';
    var count = isPhone() ? 7 : 12;
    for (var i = 0; i < count; i++) {
      var b = document.createElement('div');
      b.className = 'bd-balloon';
      b.style.left = (3 + (i * 94 / count) + Math.random() * 5) + '%';
      b.style.background = COLORS[i % COLORS.length];
      b.style.animationDuration = (11 + Math.random() * 9) + 's';
      b.style.animationDelay = (-Math.random() * 14) + 's';  // negative: already in flight
      layer.appendChild(b);
    }
    host.appendChild(layer);
  }

  function showSplash() {
    var name = (state.cfg && state.cfg.name) || 'Pibble';
    var splash = document.createElement('div');
    splash.className = 'bd-splash';
    splash.setAttribute('role', 'dialog');
    splash.setAttribute('aria-label', 'Happy birthday');

    buildBalloons(splash);

    var title = document.createElement('h1');
    title.className = 'bd-title';
    var reveal = [];                  // elements that must end up visible
    ['Happy', 'Birthday', name].forEach(function (word, i) {
      var span = document.createElement('span');
      span.className = 'bd-word';
      span.textContent = word;          // textContent, so a name can never inject markup
      title.appendChild(span);
      reveal.push({ el: span, at: 120 + i * 190 });
    });
    splash.appendChild(title);

    var sub = document.createElement('p');
    sub.className = 'bd-sub';
    sub.textContent = 'one year older, exactly as silly';
    splash.appendChild(sub);
    reveal.push({ el: sub, at: 900 });

    var photos = buildPhotos(state.cfg && state.cfg.photos);
    if (photos) {
      splash.appendChild(photos);
      if (isPhone() && state.cfg.photos.length > 1) {
        var hint = document.createElement('p');
        hint.className = 'bd-swipe-hint';
        hint.textContent = 'swipe →';
        splash.appendChild(hint);
      }
    }

    var enter = document.createElement('button');
    enter.type = 'button';
    enter.className = 'bd-enter';
    enter.textContent = 'Enter';
    splash.appendChild(enter);
    reveal.push({ el: enter, at: 1050 });

    host().appendChild(splash);

    // See the ENTRANCE ANIMATIONS note in birthday.css: visibility is driven
    // by these timers, never by an animation's fill state.
    function show(el) { el.classList.add('bd-in'); }
    if (reduceMotion) {
      reveal.forEach(function (r) { show(r.el); });
    } else {
      reveal.forEach(function (r) { setTimeout(function () { show(r.el); }, r.at); });
      // Backstop. If anything at all goes wrong with the timers above, the
      // Enter button must still be reachable - it is the only way into the
      // room once the splash is up.
      setTimeout(function () { reveal.forEach(function (r) { show(r.el); }); }, 2500);
    }
    // The canvas must come after the splash in the DOM: both sit at z-index
    // 19, so source order is what puts the confetti on top of it. Under
    // reduced motion nothing is ever drawn on it, so do not create it at
    // all rather than leave an empty full-screen layer behind with resize
    // and orientation listeners attached.
    if (!reduceMotion) ensureCanvas();
    markSplashSeen();

    if (!reduceMotion) {
      burst(isPhone() ? 55 : 110);
      // A second wave once the title has finished popping in.
      setTimeout(function () { burst(isPhone() ? 35 : 70); }, 1100);
    }

    function dismiss() {
      if (splash.classList.contains('is-leaving')) return;
      enter.disabled = true;
      splash.classList.add('is-leaving');
      var done = false;
      var finish = function () {
        if (done) return;
        done = true;
        if (splash.parentNode) splash.parentNode.removeChild(splash);
      };
      splash.addEventListener('transitionend', finish);
      // Belt and braces: if the transition never fires or never finishes
      // (reduced motion, a throttled tab), the splash still has to go away.
      setTimeout(finish, 600);
    }

    enter.addEventListener('click', dismiss);
    // An incoming call renders above the splash (z-index 20 vs 19) and stays
    // usable, but once she answers, the party should not still be in the way.
    state.dismissSplash = dismiss;

    try { enter.focus({ preventScroll: true }); } catch (e) {}
  }

  // -------------------------------------------------------------------------
  // Room decoration
  // -------------------------------------------------------------------------
  function addBunting() {
    var stage = document.getElementById('stage');
    if (!stage || stage.querySelector('.bd-bunting')) return;
    var strip = document.createElement('div');
    strip.className = 'bd-bunting';
    strip.setAttribute('aria-hidden', 'true');
    var n = isPhone() ? 14 : 24;
    for (var i = 0; i < n; i++) {
      var f = document.createElement('span');
      f.className = 'bd-flag';
      f.style.setProperty('--bd-flag', COLORS[i % COLORS.length]);
      f.style.setProperty('--bd-flag-delay', (i * 140) % 1800 + 'ms');
      strip.appendChild(f);
    }
    stage.appendChild(strip);
  }

  // The hat goes on whichever tile belongs to the birthday person. Applied as
  // a class on the avatar circle - see birthday.css for why it is drawn with
  // pseudo-elements rather than a child node.
  function placeHat() {
    if (!state.cfg || !state.cfg.who) return;
    var mine = (state.meId === state.cfg.who);
    var id = mine ? 'local-avatar-circle' : 'remote-avatar-circle';
    var el = document.getElementById(id);
    if (el) el.classList.add('bd-hat-on');
    var other = document.getElementById(mine ? 'remote-avatar-circle' : 'local-avatar-circle');
    if (other) other.classList.remove('bd-hat-on');
  }

  function addPartyButton() {
    var host = document.querySelector('.dc-header-right');
    if (!host || host.querySelector('.bd-party-btn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bd-party-btn';
    btn.title = 'Confetti';
    btn.setAttribute('aria-label', 'Confetti');
    btn.textContent = '🎉';

    var cooling = false;
    btn.addEventListener('click', function () {
      if (cooling) return;
      cooling = true;
      btn.disabled = true;
      burst(isPhone() ? 55 : 110);
      if (state.sendParty) {
        try { state.sendParty(); } catch (e) {}
      }
      // Rate limit: the button also fires at the other person, and holding it
      // down would be a way to make their phone unusable mid-call.
      setTimeout(function () { cooling = false; btn.disabled = false; }, 2500);
    });

    host.insertBefore(btn, host.firstChild);
  }

  // -------------------------------------------------------------------------
  // Public API
  // -------------------------------------------------------------------------
  window.__birthday = {
    init: function (opts) {
      opts = opts || {};
      state.cfg = opts.cfg || null;
      state.token = opts.token || '';
      state.meId = opts.meId || '';
      state.sendParty = opts.sendParty || null;
      if (!state.cfg || !state.cfg.active) return;

      // Scope hook for the few rules that have to adjust the existing room
      // chrome (see birthday.css). Removing the feature removes the class.
      document.body.classList.add('bd-on');

      addBunting();
      placeHat();
      addPartyButton();

      if (!splashAlreadySeen()) showSplash();
    },

    // Called by workspace.js when identity changes, since applyIdentity()
    // can run again after a profile switch or a peer name arriving.
    refresh: function (meId) {
      if (!state.cfg || !state.cfg.active) return;
      if (meId) state.meId = meId;
      placeHat();
    },

    burst: burst,

    // Peer pressed their party button.
    remotePartyFrom: function () { burst(isPhone() ? 50 : 100); },

    // Let the call flow clear the splash once a call is actually answered.
    dismissSplash: function () {
      if (state.dismissSplash) state.dismissSplash();
    },

    reduceMotion: reduceMotion
  };
})();
