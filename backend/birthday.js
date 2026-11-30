'use strict';

// ---------------------------------------------------------------------------
// Birthday mode.
//
// Self-contained on purpose: deleting this file plus the two frontend files
// (birthday.css / birthday.js) and the small blocks that reference them
// removes the whole feature. Nothing here is reachable before a caller has
// passed the passphrase check - server.js only ever calls into this module
// from token-gated routes.
// ---------------------------------------------------------------------------

const fs = require('fs');
const path = require('path');

// "auto" (default) | "on" | "off"
const MODE = String(process.env.BIRTHDAY_MODE || 'auto').trim().toLowerCase();

// The calendar day the party is on, in BIRTHDAY_TZ. Configurable so next
// year is an env change rather than a deploy, and so the date logic can be
// exercised without waiting for the real day.
const DATE = String(process.env.BIRTHDAY_DATE || '2026-12-01').trim();
const TZ = String(process.env.BIRTHDAY_TZ || 'Asia/Riyadh').trim();

const PHOTO_DIR = path.join(__dirname, '..', 'frontend', 'pibbles');
const PHOTO_EXT = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif'
};

// Whose birthday it is. Matches the profile id in notes.js, so the client can
// decide which avatar tile gets the party hat without hardcoding a name twice.
const CELEBRANT_ID = String(process.env.BIRTHDAY_WHO || 'hala').trim().toLowerCase();
const CELEBRANT_NAME = String(process.env.BIRTHDAY_NAME || 'Pibble').trim();

// en-CA formats as YYYY-MM-DD, which is exactly the shape we compare against.
// Using Intl rather than a fixed +03:00 offset means this stays correct if the
// zone ever gains DST, and it is the only timezone-aware date source in Node
// that needs no dependency.
let fmt = null;
function localDate(now) {
  if (!fmt) {
    fmt = new Intl.DateTimeFormat('en-CA', {
      timeZone: TZ,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }
  return fmt.format(now || new Date());
}

function isActive(now) {
  if (MODE === 'on') return true;
  if (MODE === 'off') return false;
  return localDate(now) === DATE;
}

// --- Photo manifest --------------------------------------------------------
// Read from disk rather than hardcoded so photos can be added by dropping
// files in frontend/pibbles/. Cached briefly: a readdir per unlock would be
// wasteful, but a long cache would mean a restart to see a new photo.
let cache = { at: 0, names: [] };
const CACHE_MS = 60 * 1000;

function listPhotos() {
  const now = Date.now();
  if (now - cache.at < CACHE_MS) return cache.names;
  let names = [];
  try {
    names = fs
      .readdirSync(PHOTO_DIR)
      .filter((n) => Object.prototype.hasOwnProperty.call(PHOTO_EXT, path.extname(n).toLowerCase()))
      .sort();
  } catch (err) {
    // No folder is a normal state (feature unused), not an error worth noise.
    if (err && err.code !== 'ENOENT') {
      console.log('[birthday] cannot read photo dir: %s', err.message);
    }
    names = [];
  }
  cache = { at: now, names };
  return names;
}

// Resolving a request name against the manifest - rather than joining it onto
// PHOTO_DIR - is what makes path traversal impossible: anything not already
// listed from the directory simply has no match.
function resolvePhoto(name) {
  const names = listPhotos();
  if (names.indexOf(name) === -1) return null;
  return {
    file: path.join(PHOTO_DIR, name),
    contentType: PHOTO_EXT[path.extname(name).toLowerCase()] || 'application/octet-stream'
  };
}

// What a freshly-unlocked client is told. Called only after the session token
// has been checked, so none of it can leak to the cover page.
function clientConfig(now) {
  const active = isActive(now);
  if (!active) return { active: false };
  return {
    active: true,
    who: CELEBRANT_ID,
    name: CELEBRANT_NAME,
    photos: listPhotos()
  };
}

module.exports = { isActive, clientConfig, listPhotos, resolvePhoto, localDate, MODE, DATE, TZ };
