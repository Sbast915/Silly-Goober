(function () {
  'use strict';

  var callView = document.getElementById('workspace-view');

  // Inline SVG icon set (mic on/off, cam on/off, hangup, settings, phone-in)
  var ICONS = {
    mic: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>',
    micOff: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.1.9-3.28zM4.27 3L3 4.27l6 6V11a3 3 0 0 0 4.53 2.58l1.09 1.09c-.5.29-1.05.5-1.62.6V19h2v-3.72c.53-.09 1.05-.24 1.53-.44l3.7 3.71 1.27-1.27L4.27 3zM12 3a3 3 0 0 0-3 3v.18l6 6V6a3 3 0 0 0-3-3z"/></svg>',
    cam: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4z"/></svg>',
    camOff: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M21 6.5l-4 4V7a1 1 0 0 0-1-1H9.82L21 17.18V6.5zM3.27 2L2 3.27 4.73 6H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12c.21 0 .39-.08.55-.18L19.73 21 21 19.73 3.27 2z"/></svg>',
    hangup: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.996.996 0 0 1 0-1.41C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.1-.7-.28a11.27 11.27 0 0 0-2.67-1.85.996.996 0 0 1-.55-.9v-3.1C15.15 9.25 13.6 9 12 9z"/></svg>',
    call: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>',
    settings: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>',
    expand: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>',
    shrink: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>',
    // Real fullscreen (whole display), distinct from the in-page expand above.
    fullscreen: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M3 3h8v2H5v6H3V3zm18 0v8h-2V5h-6V3h8zM3 13h2v6h6v2H3v-8zm16 0h2v8h-8v-2h6v-6z"/></svg>',
    exitFullscreen: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M9 3h2v6H5V7h4V3zm6 0h-2v6h6V7h-4V3zM9 21h2v-6H5v2h4v4zm6 0h-2v-6h6v2h-4v4z"/></svg>',
    leave: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5-5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM7 9h10v2H7V9zm6 5H7v-2h6v2zm4-6H7V6h10v2z"/></svg>',
    send: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>',
    image: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z"/></svg>',
    micNote: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>',
    person: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4 0-9 2-9 5v3h18v-3c0-3-5-5-9-5z"/></svg>',
    screen: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20 3H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h6v2H8v2h8v-2h-2v-2h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 13H4V5h16v11z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 1 1 6 0v2H9V6zm3 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>',
    lockBig: '<svg viewBox="0 0 24 24" width="38" height="38" fill="currentColor"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 1 1 6 0v2H9V6zm3 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>',
    micSmall: '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>',
    micOffSmall: '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.1.9-3.28zM4.27 3L3 4.27l6 6V11a3 3 0 0 0 4.53 2.58l1.09 1.09c-.5.29-1.05.5-1.62.6V19h2v-3.72c.53-.09 1.05-.24 1.53-.44l3.7 3.71 1.27-1.27L4.27 3zM12 3a3 3 0 0 0-3 3v.18l6 6V6a3 3 0 0 0-3-3z"/></svg>',
    // Pop-out: a small window stepping out of a larger one. Used for the
    // floating-mini-call control-bar button; also fits the eventual
    // system-video-PiP fallback on phones.
    popOut: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M19 11h-7v7h7v-7zM3 5h8v2H5v12h14v-6h2v8H3V5zm16 0h-6V3h8v8h-2V5z"/></svg>',
    // Camera flip - circular arrow around a camera body. Used on the local
    // tile only; cycles facing (user/environment) on phones, cycles the
    // enumerated camera list on desktop with several webcams attached.
    flipCamera: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20 4h-3.17l-1.84-2h-6l-1.83 2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-4.45 8.2L14 13.4V12a2 2 0 0 0-2-2h-2v-1.5L7.5 11 10 13.5V12h2a.5.5 0 0 1 .5.5v1.4l-1.55-1.2L10 13.5l3 2.5 3-2.5-.45-1.3z"/></svg>',
    // Pin - a thumbtack. Used on every tile's control row to mark it as the
    // main stage. Discord's own "pin" icon is close to this shape.
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M14 4v5l2 3v2h-5v5l-1 1-1-1v-5H4v-2l2-3V4a1 1 0 0 1-1-1V2h14v1a1 1 0 0 1-1 1h-4z"/></svg>',
    unpin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M4 4.27L2.73 3 3 2.73 20.27 20 19 21.27 14.27 16.5 13 16v5l-1 1-1-1v-5H4v-2l2-3V8.27L4 6.27V4.27zM10 5v5l-2 3h1.27L14 8.27V4a1 1 0 0 0 1-1V2h-4v1a1 1 0 0 0-1 1v1z"/></svg>',
    // Speaker on/off (deafen). Fourth standard voice-chat control after
    // mic/cam/screen; used in the control bar next to the mic button.
    speaker: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M3 10v4a1 1 0 0 0 1 1h3l4 4V5L7 9H4a1 1 0 0 0-1 1zm13.5 2A4.5 4.5 0 0 0 14 8v8c1.48-.74 2.5-2.26 2.5-4zm-2.5-7v2.07c2.89.86 5 3.54 5 6.93s-2.11 6.07-5 6.93V21c4.01-.91 7-4.49 7-8.75S18.01 4.09 14 3.17V5.07z"/></svg>',
    speakerOff: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M3.63 3.63L2.36 4.9 7.1 9.63 7 9.73 4 9H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h3l4 4v-5.73l4.26 4.26c-.68.52-1.48.87-2.26 1.01V21c1.44-.3 2.77-.95 3.86-1.84l1.25 1.25 1.27-1.27L3.63 3.63zM11 5L7.82 8.18 11 11.35V5zm10 7c0 .95-.19 1.86-.52 2.69L17 11.41c.33-.66.5-1.4.5-2.16a4.49 4.49 0 0 0-2.5-4.03v1.77l5 5c.33-.63.52-1.35.52-2.1 0-4.27-3-7.84-7-8.76V3c5.11.9 9 5.35 9 10z"/></svg>',
    // Chevron for the mic/speaker split-button menus (Discord uses the same
    // pattern beside its mute button).
    chevron: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>',
    // Resize corner grab affordance, bottom-right of a secondary tile.
    resizeCorner: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M22 22h-4v-4h4v4zM16 22h-4v-4h4v4zM22 16h-4v-4h4v4z"/></svg>',
    // Eye - "show other tiles" / "hide other tiles" fullscreen toggle.
    eye: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 5c-5 0-9.27 3.11-11 7.5C2.73 16.89 7 20 12 20s9.27-3.11 11-7.5C21.27 8.11 17 5 12 5zm0 12.5a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 7a5 5 0 0 1 5 5c0 .64-.13 1.26-.36 1.82l2.93 2.93c1.52-1.27 2.71-2.9 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16c.56-.23 1.18-.36 1.82-.36zM2 4.27l2.28 2.28.46.46A11.5 11.5 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42 2.91 2.91 1.27-1.27L3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65a3 3 0 0 0 3 3c.22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53a5 5 0 0 1-5-5c0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16a3 3 0 0 0-3-3l-.17.01z"/></svg>'
  };

  callView.innerHTML =
    '<audio id="remote-audio" autoplay playsinline></audio>' +
    '<div class="dc-header">' +
    '  <div class="dc-channel">' +
    '    <span class="dc-channel-hash">#</span>' +
    '    <span class="dc-channel-name">private-voice</span>' +
    '  </div>' +
    '  <div class="dc-header-right">' +
    '    <div class="dc-presence" id="presence-pill" title="Who’s here">' +
    '      <span class="dc-presence-dot"></span>' +
    '      <span class="dc-presence-text" id="presence-text">1 online</span>' +
    '    </div>' +
    '    <button class="dc-icon-btn" id="chat-btn" title="Chat">' + ICONS.chat + '<span class="dc-unread-dot" id="unread-dot" hidden></span></button>' +
    '    <button class="dc-icon-btn" id="profile-btn" title="Switch profile">' + ICONS.person + '</button>' +
    '    <button class="dc-icon-btn" id="settings-btn" title="Devices">' + ICONS.settings + '</button>' +
    '    <button class="dc-icon-btn dc-icon-btn-leave" id="leave-btn" title="Leave call room" aria-label="Leave call room">' + ICONS.leave + '</button>' +
    '  </div>' +
    '</div>' +

    '<div class="dc-stage" id="stage">' +
    '  <div class="dc-empty-state" id="stage-empty">' +
    '    <div class="dc-empty-title" id="empty-title">Getting camera ready...</div>' +
    '  </div>' +
    '  <div class="dc-presence-list" id="presence-list" hidden>' +
    '    <div class="dc-presence-list-title">Who’s here</div>' +
    '    <ul class="dc-presence-list-items" id="presence-list-items"></ul>' +
    '  </div>' +
    '  <div class="dc-tile dc-tile-remote" id="tile-remote" hidden>' +
    // MUST stay muted. routeRemoteStreams() assigns the SAME MediaStream to
    // this element and to #remote-audio, and that stream carries the peer's
    // audio track as well as their video. Unmuted, both elements decode and
    // render the same audio, so the peer is heard twice, very slightly out
    // of step - a hollow, comb-filtered echo on every call. #remote-audio is
    // the one and only element that plays peer audio. (#screen-video is
    // deliberately NOT muted - shared screen audio rides on that stream.)
    '    <video id="remote-video" autoplay playsinline muted></video>' +
    '    <div class="dc-tile-avatar" id="remote-avatar-overlay"><div class="dc-avatar-circle" id="remote-avatar-circle">?</div></div>' +
    '    <div class="dc-tile-label" id="remote-tile-label">Peer</div>' +
    '    <div class="dc-tile-controls">' +
    '      <button type="button" class="dc-tile-btn dc-tile-pin" data-pin="remote" title="Pin" aria-label="Pin peer tile">' + ICONS.pin + '</button>' +
    '      <button type="button" class="dc-tile-btn dc-tile-fs" id="fs-remote-btn" title="Fullscreen" aria-label="Fullscreen peer tile">' + ICONS.fullscreen + '</button>' +
    '      <button type="button" class="dc-tile-btn dc-tile-expand" id="expand-remote-btn" title="Expand" aria-label="Expand peer tile">' + ICONS.expand + '</button>' +
    '      <button type="button" class="dc-tile-btn dc-tile-shrink" id="shrink-remote-btn" title="Shrink" aria-label="Shrink peer tile" hidden>' + ICONS.shrink + '</button>' +
    '    </div>' +
    '    <div class="dc-tile-resize" data-resize="br" aria-hidden="true">' + ICONS.resizeCorner + '</div>' +
    '    <div class="dc-tile-resize dc-tile-resize-e" data-resize="e" aria-hidden="true"></div>' +
    '    <div class="dc-tile-resize dc-tile-resize-s" data-resize="s" aria-hidden="true"></div>' +
    '  </div>' +
    '  <div class="dc-tile dc-tile-local" id="tile-local" hidden>' +
    '    <video id="local-video" autoplay playsinline muted></video>' +
    '    <div class="dc-tile-avatar" id="local-avatar-overlay"><div class="dc-avatar-circle" id="local-avatar-circle">?</div></div>' +
    '    <div class="dc-tile-label" id="local-tile-label">You</div>' +
    '    <div class="dc-tile-controls">' +
    '      <button type="button" class="dc-tile-btn dc-tile-flip" id="flip-camera-btn" title="Switch camera" aria-label="Switch camera" hidden>' + ICONS.flipCamera + '</button>' +
    '      <button type="button" class="dc-tile-btn dc-tile-pin" data-pin="local" title="Pin" aria-label="Pin your tile">' + ICONS.pin + '</button>' +
    '      <button type="button" class="dc-tile-btn dc-tile-fs" id="fs-local-btn" title="Fullscreen" aria-label="Fullscreen your tile">' + ICONS.fullscreen + '</button>' +
    '      <button type="button" class="dc-tile-btn dc-tile-expand" id="expand-local-btn" title="Expand" aria-label="Expand your tile">' + ICONS.expand + '</button>' +
    '      <button type="button" class="dc-tile-btn dc-tile-shrink" id="shrink-local-btn" title="Shrink" aria-label="Shrink your tile" hidden>' + ICONS.shrink + '</button>' +
    '    </div>' +
    '    <div class="dc-tile-resize" data-resize="br" aria-hidden="true">' + ICONS.resizeCorner + '</div>' +
    '    <div class="dc-tile-resize dc-tile-resize-e" data-resize="e" aria-hidden="true"></div>' +
    '    <div class="dc-tile-resize dc-tile-resize-s" data-resize="s" aria-hidden="true"></div>' +
    '  </div>' +
    // Screen share lives in its OWN tile rather than replacing a camera:
    // a share is an extra source, not a substitute for a face.
    '  <div class="dc-tile dc-tile-screen" id="tile-screen" hidden>' +
    '    <video id="screen-video" autoplay playsinline></video>' +
    '    <div class="dc-tile-label" id="screen-tile-label">Screen</div>' +
    '    <div class="dc-screen-audio" id="screen-audio-ctl" hidden>' +
    '      <button type="button" class="dc-screen-audio-btn" id="screen-mute-btn" title="Mute shared audio"></button>' +
    '      <input type="range" id="screen-volume" min="0" max="100" step="1" aria-label="Shared audio volume" />' +
    '      <span class="dc-screen-audio-val" id="screen-volume-val">100%</span>' +
    '    </div>' +
    '    <div class="dc-share-badge" id="share-badge" hidden>SHARING SCREEN</div>' +
    '    <div class="dc-tile-controls">' +
    '      <button type="button" class="dc-tile-btn dc-tile-pin" data-pin="screen" title="Pin" aria-label="Pin shared screen">' + ICONS.pin + '</button>' +
    '      <button type="button" class="dc-tile-btn dc-tile-fs" id="fs-screen-btn" title="Fullscreen" aria-label="Fullscreen shared screen">' + ICONS.fullscreen + '</button>' +
    '      <button type="button" class="dc-tile-btn dc-tile-expand" id="expand-screen-btn" title="Expand" aria-label="Expand shared screen">' + ICONS.expand + '</button>' +
    '      <button type="button" class="dc-tile-btn dc-tile-shrink" id="shrink-screen-btn" title="Shrink" aria-label="Shrink shared screen" hidden>' + ICONS.shrink + '</button>' +
    '    </div>' +
    '    <div class="dc-tile-resize" data-resize="br" aria-hidden="true">' + ICONS.resizeCorner + '</div>' +
    '    <div class="dc-tile-resize dc-tile-resize-e" data-resize="e" aria-hidden="true"></div>' +
    '    <div class="dc-tile-resize dc-tile-resize-s" data-resize="s" aria-hidden="true"></div>' +
    '  </div>' +
    // Toast line for ephemeral feedback from the tile controls (camera flip
    // failures, device fall-back notices, pin/unpin confirmations). Sits
    // above the control bar; auto-hides.
    '  <div class="dc-tile-toast" id="tile-toast" hidden role="status" aria-live="polite"></div>' +
    '</div>' +

    '<div class="dc-status-bar">' +
    '  <span class="dc-status-dot" id="status-dot"></span>' +
    '  <span class="dc-status-text" id="call-status">Ready</span>' +
    '</div>' +

    '<div class="dc-settings" id="settings-panel" hidden>' +
    // Microphone and Speaker rows removed - those live on split-button
    // menus in the control bar now (mic button + chevron, speaker button +
    // chevron). Camera selector removed too: the "Switch camera" button
    // on the local tile is the only way to change cameras.
    '  <div class="dc-setting-row">' +
    '    <label for="autolock-select">Auto-lock during calls</label>' +
    '    <select id="autolock-select">' +
    '      <option value="0">Off</option>' +
    '      <option value="60">After 1 minute</option>' +
    '      <option value="120">After 2 minutes</option>' +
    '      <option value="300">After 5 minutes</option>' +
    '    </select>' +
    '  </div>' +
    '  <div class="dc-setting-row">' +
    '    <label for="fit-select">Video fit</label>' +
    '    <select id="fit-select">' +
    '      <option value="cover">Fill tile (crop edges)</option>' +
    '      <option value="contain">Fit entire video (black bars)</option>' +
    '      <option value="fill">Stretch to tile (distorts)</option>' +
    '    </select>' +
    '  </div>' +
    '  <div class="dc-setting-row" id="autopip-row" hidden>' +
    '    <label for="autopip-toggle">Float on tab switch</label>' +
    '    <input type="checkbox" id="autopip-toggle" />' +
    '  </div>' +
    // Ringtone row - deliberately labelled with generic words only; no
    // mention of calls, phones or the real app, in case the row is
    // seen briefly by someone over the shoulder.
    '  <div class="dc-setting-row">' +
    '    <label for="ring-mode">Alerts</label>' +
    '    <select id="ring-mode">' +
    '      <option value="sound">Sound</option>' +
    '      <option value="vibrate">Vibrate only</option>' +
    '      <option value="silent">Silent</option>' +
    '    </select>' +
    '  </div>' +
    '  <div class="dc-setting-row" id="ring-volume-row">' +
    '    <label for="ring-volume">Alert volume</label>' +
    '    <input type="range" id="ring-volume" min="0" max="100" step="5" />' +
    '  </div>' +
    '  <div class="dc-setting-row dc-setting-row-action">' +
    '    <button type="button" class="dc-setting-button" id="reset-layout-btn">Reset layout</button>' +
    '  </div>' +
    '</div>' +

    '<div class="dc-bar-reveal-zone" id="bar-reveal-zone"></div>' +
    '<div class="dc-controls" id="controls-bar">' +
    // Mic / Speaker are split buttons: the main button toggles mute, the
    // chevron opens the Input/Output menu. The pattern matches Discord's
    // own voice bar so there is nothing new to learn.
    '  <div class="dc-ctrl-split" id="mic-split">' +
    '    <button class="dc-ctrl-btn dc-ctrl-split-main" id="mute-btn" title="Mute" aria-label="Mute microphone">' + ICONS.mic + '</button>' +
    '    <button class="dc-ctrl-btn dc-ctrl-split-chevron" id="mic-menu-btn" title="Input options" aria-label="Input options" aria-haspopup="true" aria-expanded="false">' + ICONS.chevron + '</button>' +
    '  </div>' +
    '  <div class="dc-ctrl-split" id="speaker-split">' +
    '    <button class="dc-ctrl-btn dc-ctrl-split-main" id="deafen-btn" title="Mute output" aria-label="Mute output">' + ICONS.speaker + '</button>' +
    '    <button class="dc-ctrl-btn dc-ctrl-split-chevron" id="speaker-menu-btn" title="Output options" aria-label="Output options" aria-haspopup="true" aria-expanded="false">' + ICONS.chevron + '</button>' +
    '  </div>' +
    '  <button class="dc-ctrl-btn" id="camera-btn" title="Camera off">' + ICONS.cam + '</button>' +
    '  <button class="dc-ctrl-btn" id="share-btn" title="Share screen">' + ICONS.screen + '</button>' +
    // Hidden by default: revealed only during an active call AND only on
    // browsers where some form of Picture-in-Picture (document or video) is
    // available. Pointless to show a button that would do nothing.
    '  <button class="dc-ctrl-btn" id="popout-btn" title="Pop out" aria-label="Pop out" hidden>' + ICONS.popOut + '</button>' +
    '  <button class="dc-ctrl-btn dc-ctrl-primary" id="call-btn" title="Call">' + ICONS.call + '</button>' +
    '  <button class="dc-ctrl-btn" id="lock-btn" title="Lock screen" hidden>' + ICONS.lock + '</button>' +
    '  <button class="dc-ctrl-btn dc-ctrl-danger" id="end-btn" title="Hang up" hidden>' + ICONS.hangup + '</button>' +
    '</div>' +

    '<div class="dc-chat" id="chat-panel" hidden>' +
    '  <div class="dc-chat-header">' +
    '    <span>Chat</span>' +
    '    <button class="dc-icon-btn" id="chat-close" title="Close" aria-label="Close chat">&#10005;</button>' +
    '  </div>' +
    '  <div class="dc-chat-log" id="chat-log"></div>' +
    '  <div class="dc-typing" id="typing-indicator" hidden>' +
    '    <span class="dc-typing-who" id="typing-who">Peer</span>' +
    '    <span class="dc-typing-dots"><i></i><i></i><i></i></span>' +
    '  </div>' +
    '  <div class="dc-chat-compose">' +
    '    <button class="dc-chat-btn" id="chat-image-btn" title="Send image" aria-label="Send image">' + ICONS.image + '</button>' +
    '    <button class="dc-chat-btn" id="chat-audio-btn" title="Hold to record" aria-label="Record voice note">' + ICONS.micNote + '</button>' +
    '    <textarea class="dc-chat-input" id="chat-input" rows="1" placeholder="Message..." maxlength="4000"></textarea>' +
    '    <button class="dc-chat-btn dc-chat-send" id="chat-send" title="Send" aria-label="Send">' + ICONS.send + '</button>' +
    '    <input type="file" id="chat-file" accept="image/*" hidden />' +
    '  </div>' +
    '</div>' +
    '<div class="dc-lightbox" id="chat-lightbox" hidden><img id="lightbox-img" alt="" /></div>' +
    // Corner toast for messages that arrive while the chat panel is closed.
    '<div class="dc-toasts" id="chat-toasts"></div>' +
    '<div class="dc-lock-overlay" id="lock-overlay" hidden>' +
    '  <div class="dc-lock-peer" id="lock-peer">Peer</div>' +
    '  <div class="dc-lock-timer" id="lock-timer">00:00</div>' +
    '  <div class="dc-lock-mic" id="lock-mic"><span id="lock-mic-icon"></span><span id="lock-mic-text">Mic on</span></div>' +
    '  <div class="dc-lock-hold" id="lock-hold">' +
    '    <svg class="dc-lock-ring" viewBox="0 0 132 132">' +
    '      <circle class="dc-lock-ring-track" cx="66" cy="66" r="62"></circle>' +
    '      <circle class="dc-lock-ring-fill" id="lock-ring" cx="66" cy="66" r="62"></circle>' +
    '    </svg>' +
    '    <span class="dc-lock-icon" id="lock-icon">' + ICONS.lockBig + '</span>' +
    '  </div>' +
    '  <div class="dc-lock-hint" id="lock-hint">Press and hold to unlock</div>' +
    '</div>' +
    '<div class="dc-ended" id="call-ended-toast" hidden>' +
    '  <div class="dc-ended-card">' +
    '    <div class="dc-ended-avatar" id="ended-avatar">?</div>' +
    '    <div class="dc-ended-text" id="ended-text">Call ended</div>' +
    '  </div>' +
    '</div>' +
    '<div class="dc-incoming" id="incoming-call" hidden>' +
    '  <div class="dc-incoming-card">' +
    '    <div class="dc-incoming-avatar" id="incoming-avatar">?</div>' +
    '    <div class="dc-incoming-name" id="incoming-name">Incoming call</div>' +
    '    <div class="dc-incoming-sub" id="incoming-sub"></div>' +
    '    <div class="dc-incoming-actions">' +
    '      <button class="dc-ctrl-btn dc-ctrl-danger" id="decline-btn" title="Decline">' + ICONS.hangup + '</button>' +
    '      <button class="dc-ctrl-btn dc-ctrl-accept" id="accept-btn" title="Accept">' + ICONS.call + '</button>' +
    '    </div>' +
    // One-tap mute reachable without hunting through settings. Stays visible
    // during the ringing state and goes away once the overlay hides. "Silent"
    // / "Silence" is deliberately generic to match the Alerts row above.
    '    <button type="button" class="dc-incoming-silence" id="silence-btn" title="Silence">Silence</button>' +
    '  </div>' +
    '</div>' +
    // Small unobtrusive hint when the AudioContext is stuck in "suspended"
    // (browsers\' autoplay policy after a page reload with no gesture). One
    // tap anywhere on the hint resumes the context. Positioned near the
    // status pill so it never overlaps the call controls.
    '<div class="dc-ring-hint" id="ring-hint" hidden role="button" tabindex="0">Tap to enable sound</div>' +
    // Input / Output menus. Mounted inside the view so they sit on top of
    // the stage without needing portal plumbing, and they close whenever
    // the control bar does.
    '<div class="dc-device-menu" id="input-menu" hidden role="menu" aria-label="Input options">' +
    '  <div class="dc-device-menu-title">Input</div>' +
    '  <div class="dc-device-menu-list" id="input-menu-list"></div>' +
    '  <div class="dc-device-menu-meter">' +
    '    <span class="dc-device-menu-meter-label">Level</span>' +
    '    <div class="dc-device-meter-bar"><div class="dc-device-meter-fill" id="input-meter-fill"></div></div>' +
    '  </div>' +
    '</div>' +
    '<div class="dc-device-menu" id="output-menu" hidden role="menu" aria-label="Output options">' +
    '  <div class="dc-device-menu-title">Output</div>' +
    '  <div class="dc-device-menu-list" id="output-menu-list"></div>' +
    '  <div class="dc-device-menu-note" id="output-menu-note" hidden>Output follows your phone\'s audio route</div>' +
    '  <div class="dc-device-menu-vol">' +
    '    <span class="dc-device-menu-vol-label">Volume</span>' +
    '    <input type="range" id="output-volume" min="0" max="100" step="1" aria-label="Output volume" />' +
    '  </div>' +
    '</div>';

  var remoteVideo = document.getElementById('remote-video');
  var remoteAudio = document.getElementById('remote-audio');
  var localVideo = document.getElementById('local-video');
  var statusEl = document.getElementById('call-status');
  var statusDot = document.getElementById('status-dot');
  var incomingCall = document.getElementById('incoming-call');
  var acceptBtn = document.getElementById('accept-btn');
  var declineBtn = document.getElementById('decline-btn');
  // Device selects are gone from the settings panel; the split-button
  // menus below take their place. These DOM refs are the new menus.
  var muteBtn = document.getElementById('mute-btn');
  var deafenBtn = document.getElementById('deafen-btn');
  var micMenuBtn = document.getElementById('mic-menu-btn');
  var speakerMenuBtn = document.getElementById('speaker-menu-btn');
  var inputMenu = document.getElementById('input-menu');
  var inputMenuList = document.getElementById('input-menu-list');
  var inputMeterFill = document.getElementById('input-meter-fill');
  var outputMenu = document.getElementById('output-menu');
  var outputMenuList = document.getElementById('output-menu-list');
  var outputMenuNote = document.getElementById('output-menu-note');
  var outputVolumeInput = document.getElementById('output-volume');
  var callBtn = document.getElementById('call-btn');
  var endBtn = document.getElementById('end-btn');
  var cameraBtn = document.getElementById('camera-btn');
  var flipCameraBtn = document.getElementById('flip-camera-btn');
  var popOutBtn = document.getElementById('popout-btn');
  var settingsBtn = document.getElementById('settings-btn');
  var settingsPanel = document.getElementById('settings-panel');
  var resetLayoutBtn = document.getElementById('reset-layout-btn');
  var tileToast = document.getElementById('tile-toast');
  var tileLocal = document.getElementById('tile-local');
  var tileRemote = document.getElementById('tile-remote');
  var fitSelect = document.getElementById('fit-select');
  var endedToast = document.getElementById('call-ended-toast');
  var endedAvatar = document.getElementById('ended-avatar');
  var endedText = document.getElementById('ended-text');
  var stageEl = document.getElementById('stage');
  var stageEmpty = document.getElementById('stage-empty');
  var emptyTitle = document.getElementById('empty-title');
  var expandRemoteBtn = document.getElementById('expand-remote-btn');
  var expandLocalBtn = document.getElementById('expand-local-btn');
  var expandScreenBtn = document.getElementById('expand-screen-btn');
  var shrinkRemoteBtn = document.getElementById('shrink-remote-btn');
  var shrinkLocalBtn = document.getElementById('shrink-local-btn');
  var shrinkScreenBtn = document.getElementById('shrink-screen-btn');
  var fsLocalBtn = document.getElementById('fs-local-btn');
  var fsRemoteBtn = document.getElementById('fs-remote-btn');
  var fsScreenBtn = document.getElementById('fs-screen-btn');
  var tileScreen = document.getElementById('tile-screen');
  var screenVideo = document.getElementById('screen-video');
  var screenTileLabel = document.getElementById('screen-tile-label');
  var presenceText = document.getElementById('presence-text');
  var presencePill = document.getElementById('presence-pill');
  var localTileLabel = document.getElementById('local-tile-label');
  var remoteTileLabel = document.getElementById('remote-tile-label');
  var localAvatarCircle = document.getElementById('local-avatar-circle');
  var remoteAvatarCircle = document.getElementById('remote-avatar-circle');
  var shareBtn = document.getElementById('share-btn');
  var controlsBar = document.getElementById('controls-bar');
  var shareBadge = document.getElementById('share-badge');
  var presenceList = document.getElementById('presence-list');
  var presenceListItems = document.getElementById('presence-list-items');
  var incomingAvatar = document.getElementById('incoming-avatar');
  var incomingName = document.getElementById('incoming-name');
  var incomingSub = document.getElementById('incoming-sub');
  var leaveBtn = document.getElementById('leave-btn');

  // Touch detection: on touch devices there is no hover, so we force
  // affordances (expand button etc.) to be fully visible.
  var isTouch = (window.matchMedia && window.matchMedia('(hover: none)').matches) ||
                (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
                ('ontouchstart' in window);
  if (isTouch) document.body.classList.add('is-touch');

  // isTouch is captured once at load, which goes stale on a hybrid device
  // or if the input mode changes. For decisions made at interaction time,
  // ask the same media query the CSS uses so the two can never disagree.
  function noHoverNow() {
    return !!(window.matchMedia &&
      (window.matchMedia('(hover: none)').matches ||
       window.matchMedia('(pointer: coarse)').matches));
  }

  var FALLBACK_ICE = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    {
      urls: [
        'turn:openrelay.metered.ca:80',
        'turn:openrelay.metered.ca:443',
        'turn:openrelay.metered.ca:443?transport=tcp'
      ],
      username: 'openrelayproject',
      credential: 'openrelayproject'
    }
  ];
  var iceServers = FALLBACK_ICE;
  var iceSourceLabel = 'fallback';

  var socket = io({ path: '/api/sync', auth: { token: window.__SESSION_KEY } });
  var localStream = null;
  var pc = null;
  var pendingCandidates = [];
  var callState = 'idle';           // idle | calling | ringing | in-call
  var role = 'none';                // 'caller' | 'callee' | 'none'

  // Perfect-negotiation state. Renegotiation only became necessary once a
  // screen share could add tracks mid-call; before that there was exactly
  // one offer/answer per call and glare was impossible.
  var makingOffer = false;
  var ignoreOffer = false;
  var canRenegotiate = false;
  // The callee is the polite peer: on a collision it yields. The roles are
  // already asymmetric here (one side rings, the other answers), so this
  // needs no extra negotiation of its own.
  function isPolite() { return role === 'callee'; }
  var t0 = Date.now();
  var localCandCount = 0;
  var remoteCandCount = 0;
  var wakeLock = null;
  var silentCtx = null;
  var silentSrc = null;
  var wasInCallBeforeHidden = false;
  var hasLocalMedia = false;
  var hasRemoteMedia = false;
  var hasScreenMedia = false;
  var focusMode = 'none'; // 'none' | 'local' | 'remote' | 'screen'

  // Voice-activity detection
  var vadCtx = null;
  var vadLocalSource = null, vadLocalAnalyser = null;
  var vadRemoteSource = null, vadRemoteAnalyser = null;
  var vadRafId = 0;
  var localSpeakingUntil = 0, remoteSpeakingUntil = 0;
  var VAD_THRESHOLD_RMS = 0.05;   // ~-26dB
  var VAD_HANG_MS = 250;          // keep ring on 250ms past last loud sample (hysteresis)

  // ---------- Name + avatar identity ----------
  var myProfile = window.__PROFILE || { id: 'seb', label: 'Seb' };
  var myId = myProfile.id;                 // 'seb' | 'hala' - what the server keys on
  var myName = myProfile.label || 'You';
  var peerName = 'Peer';

  function initialOf(name) {
    var n = (name || '').trim();
    return n ? n.charAt(0).toUpperCase() : '?';
  }
  function colorForName(name) {
    var h = 0;
    var s = String(name || '');
    for (var i = 0; i < s.length; i++) h = ((h * 31) + s.charCodeAt(i)) >>> 0;
    return 'hsl(' + (h % 360) + ', 55%, 42%)';
  }
  function applyIdentity() {
    localTileLabel.textContent = myName;
    localAvatarCircle.textContent = initialOf(myName);
    localAvatarCircle.style.background = colorForName(myName);

    remoteTileLabel.textContent = peerName;
    remoteAvatarCircle.textContent = initialOf(peerName);
    remoteAvatarCircle.style.background = colorForName(peerName);

    // Also refresh the incoming-call card with the peer's real identity so
    // it never shows a generic "P" or "Incoming call" placeholder.
    if (incomingAvatar) {
      incomingAvatar.textContent = initialOf(peerName);
      incomingAvatar.style.background = colorForName(peerName);
    }
    if (incomingName) incomingName.textContent = peerName + ' is calling';
    if (incomingSub) incomingSub.textContent = 'Tap to answer';

    // BIRTHDAY: the party hat is a class on the avatar circle, and the
    // textContent assignments above would not remove it - but which tile
    // the hat belongs on can change when a profile is switched.
    if (window.__birthday) {
      try { window.__birthday.refresh(myId); } catch (e) {}
    }
  }
  applyIdentity();

  // ---------- Role (participant vs observer) ----------
  var myRole = 'participant'; // updated when server sends 'role-assigned'

  // Silent unless explicitly enabled: localStorage.setItem('notes.diag','1')
  var DEBUG = false;
  try { DEBUG = localStorage.getItem('notes.diag') === '1'; } catch (e) {}
  function log() {
    if (!DEBUG) return;
    var args = Array.prototype.slice.call(arguments);
    var elapsed = ((Date.now() - t0) / 1000).toFixed(2);
    args.unshift('[' + role + ' t+' + elapsed + 's]');
    console.log.apply(console, args);
  }

  function summarizeSdp(sdp) {
    if (!sdp || !sdp.sdp) return '(empty)';
    var lines = sdp.sdp.split(/\r?\n/);
    var mlines = lines.filter(function (l) { return l.indexOf('m=') === 0; }).map(function (l) { return l.slice(0, 30); });
    return sdp.type + ' bytes=' + sdp.sdp.length + ' m=' + JSON.stringify(mlines);
  }

  function setStatus(text, kind) {
    statusEl.textContent = text;
    statusDot.className = 'dc-status-dot ' + (kind ? 'dc-status-' + kind : '');
  }

  function setCallState(state) {
    log('state ->', state);
    callState = state;
    incomingCall.hidden = state !== 'ringing';
    callBtn.hidden = state !== 'idle';
    endBtn.hidden = state === 'idle';
    callView.classList.toggle('dc-in-call', state === 'in-call');

    refreshStage();

    // Lock is only meaningful during a live call.
    lockBtn.hidden = state !== 'in-call';
    if (state !== 'in-call') {
      unlockScreen('call state changed');
      clearAutoLockTimer();
      stopCallTimer();
      disarmHangup();
    }

    enableBarOverlay(state === 'in-call');
    if (state === 'in-call') {
      armHistoryGuard();
      scheduleAutoLock();
      acquireWakeLock();
      startSilentKeepalive();
      setupMediaSession();
      lockLandscape();
      armIceTimeout();
      // Make sure the remote audio element is explicitly playing - helps
      // browsers count this page as "playing audio" for background purposes.
      try { remoteAudio.play().catch(function () {}); } catch (e) {}
      emitMediaState();
    } else if (state === 'idle') {
      disarmHistoryGuard();
      releaseWakeLock();
      stopSilentKeepalive();
      stopVoiceActivityDetection();
      tearDownMediaSession();
      unlockOrientation();
      resetFocus();
    }
  }

  function refreshStage() {
    tileLocal.hidden = !hasLocalMedia;
    tileRemote.hidden = !hasRemoteMedia;
    // The screen tile exists only while somebody is actually sharing.
    tileScreen.hidden = !hasScreenMedia;
    // Tile count drives the grid layout, so it has to be recomputed here
    // rather than only when a share starts.
    var shown = (hasLocalMedia ? 1 : 0) + (hasRemoteMedia ? 1 : 0) + (hasScreenMedia ? 1 : 0);
    stageEl.setAttribute('data-tiles', String(shown));
    // A focused tile that just disappeared would leave the stage stuck in a
    // focus mode with nothing focused.
    if (focusMode === 'screen' && !hasScreenMedia) setFocus('none');
    if (focusMode === 'remote' && !hasRemoteMedia) setFocus('none');

    var showPresenceList = (callState === 'idle');
    if (presenceList) presenceList.hidden = !showPresenceList;

    // The moment a real peer stream is present, no incoming/waiting/loading
    // text should show. This is the "hide status once connected" guarantee.
    if (hasRemoteMedia) {
      stageEmpty.hidden = true;
      return;
    }

    if (!hasLocalMedia && !hasRemoteMedia && callState === 'idle') {
      stageEmpty.hidden = !!(presenceList && !presenceList.hidden);
      emptyTitle.textContent = 'Getting camera ready...';
    } else if (hasLocalMedia && !hasRemoteMedia && callState !== 'idle') {
      stageEmpty.hidden = false;
      var whom = (peerName && peerName !== 'Peer') ? peerName : 'peer';
      emptyTitle.textContent = callState === 'calling' ? ('Calling ' + whom + '...') : ('Waiting for ' + whom + '...');
    } else {
      stageEmpty.hidden = true;
    }
  }

  function resetFocus() {
    focusMode = 'none';
    resetPipPosition();
    stageEl.classList.remove('dc-focus-local', 'dc-focus-remote');
    expandLocalBtn.hidden = false;
    expandRemoteBtn.hidden = false;
    shrinkLocalBtn.hidden = true;
    shrinkRemoteBtn.hidden = true;
  }

  async function fetchIceConfig() {
    try {
      var r = await fetch('/api/session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + (window.__SESSION_KEY || '')
        },
        body: '{}'
      });
      if (!r.ok) { log('ice-config non-ok', r.status); return; }
      var data = await r.json();
      if (data && data.ok && Array.isArray(data.iceServers) && data.iceServers.length) {
        iceServers = data.iceServers;
        iceSourceLabel = data.source || 'unknown';
        log('ice-config loaded source=', data.source, 'servers=', iceServers.length);
      }
    } catch (err) {
      log('ice-config error', err && err.message);
    }
  }

  // ==== BIRTHDAY (remove this block to remove the feature) ================
  // Loaded lazily and only when the server - which answers /api/session only
  // to a caller holding a valid session token - says the day is on. Nothing
  // here is reachable from the cover page.
  var birthdayLoaded = false;

  // Fetched on room entry, on its own endpoint so the ICE/TURN path is left
  // exactly as it was. A failure here is silent: the room works without it.
  async function loadBirthday() {
    try {
      var r = await fetch('/api/room', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + (window.__SESSION_KEY || '')
        },
        body: '{}'
      });
      if (!r.ok) return;
      var data = await r.json();
      if (data && data.birthday) setupBirthday(data.birthday);
    } catch (err) {
      log('room config unavailable', err && err.message);
    }
  }

  function setupBirthday(cfg) {
    if (birthdayLoaded || !cfg || !cfg.active) return;
    birthdayLoaded = true;
    log('birthday mode active, photos=', (cfg.photos || []).length);

    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'birthday.css';
    document.head.appendChild(css);

    var s = document.createElement('script');
    s.src = 'birthday.js';
    s.onload = function () {
      if (!window.__birthday) return;
      window.__birthday.init({
        cfg: cfg,
        token: window.__SESSION_KEY || '',
        meId: myId,
        sendParty: function () { socket.emit('party'); }
      });
    };
    // A failed load must never take the call app down with it.
    s.onerror = function () { log('birthday module failed to load'); };
    document.body.appendChild(s);
  }

  function party(what) {
    if (window.__birthday && window.__birthday[what]) {
      try { window.__birthday[what](); } catch (e) {}
    }
  }
  // ==== /BIRTHDAY =========================================================

  async function initMedia() {
    setStatus('Loading camera...', 'connecting');
    try {
      localStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        },
        video: true
      });
      localVideo.srcObject = localStream;
      // Mobile Safari/Chrome often will not start the preview from the
      // autoplay attribute alone even with muted+playsinline. Calling
      // play() explicitly (inside the user-gesture-descended async chain)
      // is what actually makes the local preview appear on a phone.
      try { await localVideo.play(); } catch (playErr) {
        log('localVideo.play() rejected:', playErr && playErr.name, playErr && playErr.message);
      }
      hasLocalMedia = true;
      // Reflect the CURRENT camera track state onto the tile (in case it's
      // disabled programmatically later) - starts on.
      tileLocal.classList.remove('dc-cam-off');
      setStatus('Ready to go!', 'ready');
      refreshStage();
      applyMirrorForTrack(localStream.getVideoTracks()[0]);
      await refreshDeviceState();
    } catch (err) {
      log('getUserMedia error', err && err.name, err && err.message);
      setStatus('Camera/mic permission needed', 'error');
    }
  }

  // --------------------------------------------------------------------
  // Devices (inputs + outputs)
  //
  // Design:
  //   - One enumerateDevices() call, split three ways. Mics and speakers
  //     feed the Input/Output menus; cameras feed the flip-button logic
  //     (cycle facingMode first, enumerate only as a fall-back).
  //   - Selected IDs are remembered in localStorage per kind. They are
  //     reapplied whenever the device is present on the next call to
  //     refreshDeviceState(); when it disappears (AirPods walked away),
  //     the "default" fallback kicks in and a short toast explains.
  //   - Labels are hidden until getUserMedia has succeeded once (browser
  //     privacy). We re-enumerate after initMedia so the menus have real
  //     names on first open.
  //
  // Nothing here uses setSinkId as a stealth volume control; mic-mute
  // and output-mute are two SEPARATE paths with no shared state, which
  // addresses the user's "mic also mutes the output" question. The two
  // mute booleans ride on separate buttons and never cross.
  // --------------------------------------------------------------------
  var MIC_DEVICE_KEY     = 'notes.audio.inputDeviceId';
  var SPEAKER_DEVICE_KEY = 'notes.audio.outputDeviceId';
  var CAMERA_FACING_KEY  = 'notes.video.facing';          // 'user' | 'environment'
  var CAMERA_DEVICE_KEY  = 'notes.video.deviceId';
  var OUTPUT_VOLUME_KEY  = 'notes.audio.outputVolume';
  var OUTPUT_MUTED_KEY   = 'notes.audio.outputMuted';
  var deviceCache = { mics: [], cams: [], speakers: [] };
  var selectedMicId = '';
  var selectedSpeakerId = '';
  var outputVolume = 1;
  var outputMuted = false;
  try { selectedMicId     = localStorage.getItem(MIC_DEVICE_KEY)     || ''; } catch (e) {}
  try { selectedSpeakerId = localStorage.getItem(SPEAKER_DEVICE_KEY) || ''; } catch (e) {}
  try {
    var ov = parseFloat(localStorage.getItem(OUTPUT_VOLUME_KEY));
    if (!isNaN(ov) && ov >= 0 && ov <= 1) outputVolume = ov;
  } catch (e) {}
  try { outputMuted = localStorage.getItem(OUTPUT_MUTED_KEY) === '1'; } catch (e) {}

  function diagLog() {
    var on = false;
    try { on = localStorage.getItem('notes.diag') === '1'; } catch (e) {}
    if (!on) return;
    log.apply(null, ['DIAG'].concat([].slice.call(arguments)));
  }

  async function enumerateAll() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
      return { mics: [], cams: [], speakers: [] };
    }
    var devices;
    try { devices = await navigator.mediaDevices.enumerateDevices(); }
    catch (err) { log('enumerateDevices failed', err && err.message); return { mics: [], cams: [], speakers: [] }; }
    var result = {
      mics:     devices.filter(function (d) { return d.kind === 'audioinput';  }),
      cams:     devices.filter(function (d) { return d.kind === 'videoinput';  }),
      speakers: devices.filter(function (d) { return d.kind === 'audiooutput'; })
    };
    diagLog('devices mics=' + result.mics.length + ' cams=' + result.cams.length + ' spk=' + result.speakers.length);
    diagLog('devices labels', JSON.stringify(devices.map(function (d) { return d.kind + ':' + (d.label || '<empty>'); })));
    return result;
  }

  async function refreshDeviceState() {
    deviceCache = await enumerateAll();
    renderInputMenu();
    renderOutputMenu();
    refreshFlipCameraBtn();
    applyRememberedOutput();     // in case the remembered speaker reappeared
  }

  if (navigator.mediaDevices && typeof navigator.mediaDevices.addEventListener === 'function') {
    navigator.mediaDevices.addEventListener('devicechange', async function () {
      log('EVENT devicechange');
      await refreshDeviceState();
      // Selected input/output disappeared? Fall back to default and toast.
      var current = localStream && localStream.getAudioTracks()[0];
      var activeMicId = current ? (current.getSettings().deviceId || '') : '';
      if (selectedMicId && !deviceCache.mics.some(function (m) { return m.deviceId === selectedMicId; })) {
        showTileToast('Microphone disconnected, switched to default');
        selectedMicId = '';
        try { localStorage.removeItem(MIC_DEVICE_KEY); } catch (e) {}
        if (activeMicId !== '') switchMicTo('').catch(function () {});
      }
      if (selectedSpeakerId && !deviceCache.speakers.some(function (s) { return s.deviceId === selectedSpeakerId; })) {
        showTileToast('Speaker disconnected, switched to default');
        selectedSpeakerId = '';
        try { localStorage.removeItem(SPEAKER_DEVICE_KEY); } catch (e) {}
        applyRememberedOutput();
      }
    });
  }

  // --- Input mute (mic): only touches track.enabled ---
  // --- Output mute (speaker): only touches playback elements ---
  // They share NOTHING. This is the fix for the "mic also mutes output"
  // confusion - that was really the absence of an output control, so the
  // user had no other button to press.
  function applyOutputMute() {
    var effectiveVolume = outputMuted ? 0 : outputVolume;
    try { remoteAudio.muted  = outputMuted; remoteAudio.volume  = effectiveVolume; } catch (e) {}
    try { remoteVideo.muted  = true;       /* remoteVideo always muted - routeRemoteStreams note */ } catch (e) {}
    // Screen-share audio: the user has their own volume slider for this on
    // the screen tile; route mute through the same gate, but keep its
    // volume preference independent.
    if (!localScreenStream) {
      try {
        if (outputMuted) {
          screenVideo.muted = true;
        } else {
          // Hand screen volume back to its own controller.
          applyScreenVolume();
        }
      } catch (e) {}
    }
    // Ring sounds never go through these elements, they have their own
    // master gain. Spec says output mute is for call audio only.
    paintDeafenBtn();
  }

  function paintDeafenBtn() {
    if (!deafenBtn) return;
    deafenBtn.classList.toggle('dc-ctrl-off', outputMuted);
    deafenBtn.innerHTML = outputMuted ? ICONS.speakerOff : ICONS.speaker;
    deafenBtn.title = outputMuted ? 'Unmute output' : 'Mute output';
    deafenBtn.setAttribute('aria-pressed', String(outputMuted));
  }

  function applyRememberedOutput() {
    if (outputVolumeInput) outputVolumeInput.value = Math.round(outputVolume * 100);
    applyOutputMute();
    applySpeakerSink(selectedSpeakerId);
  }

  async function applySpeakerSink(deviceId) {
    if (typeof remoteAudio.setSinkId !== 'function') return;
    try {
      await remoteAudio.setSinkId(deviceId || '');
      if (typeof remoteVideo.setSinkId === 'function') await remoteVideo.setSinkId(deviceId || '');
      if (typeof screenVideo.setSinkId === 'function') await screenVideo.setSinkId(deviceId || '');
      // Ring-sound AudioContext routing - only if the browser implements it
      // (Chromium 110+ experimental; unsupported in most browsers today).
      if (ringCtx && typeof ringCtx.setSinkId === 'function') {
        try { await ringCtx.setSinkId(deviceId || ''); } catch (e) { log('ringCtx setSinkId error', e && e.message); }
      }
      log('setSinkId ->', deviceId || '(default)');
    } catch (err) { log('setSinkId error', err && err.message); }
  }

  async function switchMicTo(deviceId) {
    if (!localStream) return;
    var constraints = { audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true
    } };
    if (deviceId) constraints.audio.deviceId = { exact: deviceId };
    try {
      var newStream = await navigator.mediaDevices.getUserMedia(constraints);
      var newTrack = newStream.getAudioTracks()[0];
      var oldTrack = localStream.getAudioTracks()[0];
      // Preserve mute state across the swap - if the mic was muted before,
      // the new track must land in the same muted state.
      if (oldTrack) newTrack.enabled = oldTrack.enabled;
      if (oldTrack) { localStream.removeTrack(oldTrack); oldTrack.stop(); }
      localStream.addTrack(newTrack);
      if (pc) {
        var sender = pc.getSenders().find(function (s) { return s.track && s.track.kind === 'audio'; });
        if (sender) await sender.replaceTrack(newTrack);
      }
      selectedMicId = deviceId || '';
      try { localStorage.setItem(MIC_DEVICE_KEY, selectedMicId); } catch (e) {}
      renderInputMenu();
      diagLog('mic active ->', deviceId || '(default)');
    } catch (err) {
      log('mic switch error', err && err.message);
      showTileToast('Could not switch microphone');
    }
  }

  function renderInputMenu() {
    if (!inputMenuList) return;
    inputMenuList.innerHTML = '';
    var mics = deviceCache.mics;
    if (mics.length === 0) {
      var em = document.createElement('div');
      em.className = 'dc-device-menu-empty';
      em.textContent = 'No input devices';
      inputMenuList.appendChild(em);
      return;
    }
    var current = localStream && localStream.getAudioTracks()[0];
    var currentId = current ? (current.getSettings().deviceId || '') : '';
    mics.forEach(function (d, i) {
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'dc-device-menu-item';
      row.setAttribute('role', 'menuitemradio');
      var isCurrent = (d.deviceId === currentId) || (!currentId && i === 0 && !selectedMicId);
      row.setAttribute('aria-checked', String(isCurrent));
      if (isCurrent) row.classList.add('is-current');
      row.innerHTML = '<span class="dc-device-menu-tick" aria-hidden="true">&#10003;</span>' +
                      '<span class="dc-device-menu-name"></span>';
      row.querySelector('.dc-device-menu-name').textContent = d.label || ('Microphone ' + (i + 1));
      row.addEventListener('click', function () {
        switchMicTo(d.deviceId).catch(function () {});
        closeDeviceMenus();
      });
      inputMenuList.appendChild(row);
    });
  }

  function renderOutputMenu() {
    if (!outputMenuList || !outputMenuNote) return;
    outputMenuList.innerHTML = '';
    var speakers = deviceCache.speakers;
    var canSetSink = typeof remoteAudio.setSinkId === 'function' && speakers.length > 0;
    if (!canSetSink) {
      outputMenuNote.hidden = false;
      return;
    }
    outputMenuNote.hidden = true;
    speakers.forEach(function (d, i) {
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'dc-device-menu-item';
      row.setAttribute('role', 'menuitemradio');
      var isCurrent = (d.deviceId === selectedSpeakerId) || (!selectedSpeakerId && d.deviceId === 'default');
      row.setAttribute('aria-checked', String(isCurrent));
      if (isCurrent) row.classList.add('is-current');
      row.innerHTML = '<span class="dc-device-menu-tick" aria-hidden="true">&#10003;</span>' +
                      '<span class="dc-device-menu-name"></span>';
      row.querySelector('.dc-device-menu-name').textContent = d.label || ('Output ' + (i + 1));
      row.addEventListener('click', function () {
        selectedSpeakerId = d.deviceId;
        try { localStorage.setItem(SPEAKER_DEVICE_KEY, selectedSpeakerId); } catch (e) {}
        renderOutputMenu();
        applySpeakerSink(selectedSpeakerId);
        closeDeviceMenus();
      });
      outputMenuList.appendChild(row);
    });
  }

  // Small tile-anchored toast. Not a chat toast; this is the camera-flip /
  // device-disconnect feedback, so it's short-lived and single-line.
  var tileToastTimer = 0;
  function showTileToast(message, ttl) {
    if (!tileToast) return;
    tileToast.textContent = message;
    tileToast.hidden = false;
    if (tileToastTimer) { clearTimeout(tileToastTimer); tileToastTimer = 0; }
    tileToastTimer = setTimeout(function () {
      tileToast.hidden = true;
      tileToastTimer = 0;
    }, typeof ttl === 'number' ? ttl : 2600);
  }

  // Keep the pattern old mute/camera buttons used (log + no-op when stream missing).
  if (deafenBtn) deafenBtn.addEventListener('click', function () {
    outputMuted = !outputMuted;
    try { localStorage.setItem(OUTPUT_MUTED_KEY, outputMuted ? '1' : '0'); } catch (e) {}
    applyOutputMute();
    log('output muted ->', outputMuted);
  });
  if (outputVolumeInput) outputVolumeInput.addEventListener('input', function () {
    var v = parseInt(outputVolumeInput.value, 10);
    if (isNaN(v)) return;
    outputVolume = Math.max(0, Math.min(1, v / 100));
    try { localStorage.setItem(OUTPUT_VOLUME_KEY, String(outputVolume)); } catch (e) {}
    // Changing the volume unmutes.
    if (outputMuted && outputVolume > 0) {
      outputMuted = false;
      try { localStorage.setItem(OUTPUT_MUTED_KEY, '0'); } catch (e) {}
    }
    applyOutputMute();
  });
  paintDeafenBtn();

  // --------------------------------------------------------------------
  // Camera flip (feature A)
  //
  // Strategy, in order of preference:
  //   1. navigator.mediaDevices.getUserMedia({ video: { facingMode:
  //      { exact: nextFacing } } }) - the phone semantics.
  //   2. Same with 'ideal' - some Chrome Androids refuse 'exact' but will
  //      swap given 'ideal'.
  //   3. Cycle through enumerateDevices()'s videoinput list by deviceId -
  //      covers desktop with several webcams, and phones whose browsers
  //      do not honour facingMode at all.
  //
  // Whichever path wins, the new MediaStream is adopted via removeTrack/
  // addTrack on the EXISTING localStream so the PiP and the local tile
  // keep pointing at the same MediaStream object. The PeerConnection gets
  // replaceTrack(), which never renegotiates. The old track is stopped
  // BEFORE we try to open the new one - many Android phones refuse to
  // open two cameras at once and will throw AbortError if we don't.
  //
  // If the whole flow fails, nothing changes: the old track is still live,
  // the tile does not sit on "Loading camera", and a toast explains.
  // --------------------------------------------------------------------
  var currentFacing = '';           // 'user' | 'environment' | ''
  var cameraSwitching = false;
  try { currentFacing = localStorage.getItem(CAMERA_FACING_KEY) || ''; } catch (e) {}

  function applyMirrorForTrack(track) {
    if (!track) return;
    // Mirror is a class on the tile itself; style.css only applies the
    // transform when the class is present. The remote side NEVER mirrors.
    var settings = {};
    try { settings = track.getSettings() || {}; } catch (e) {}
    var facing = settings.facingMode || currentFacing;
    // Default: front cameras mirror, rear cameras do not. If we cannot tell,
    // assume front (preserves previous behaviour on single-camera laptops).
    var shouldMirror = (facing !== 'environment');
    tileLocal.classList.toggle('dc-mirror', shouldMirror);
    diagLog('mirror ->', shouldMirror ? 'on' : 'off', 'facing=' + (facing || 'unknown'));
  }

  function nextFacing(cur) { return cur === 'user' ? 'environment' : 'user'; }

  async function tryOpenVideo(constraints) {
    // The active camera must be stopped before the new one is opened:
    // enough Android phones cannot open two at once that this is the only
    // reliable order.
    var old = localStream && localStream.getVideoTracks()[0];
    if (old) { try { old.stop(); } catch (e) {} }
    var stream = await navigator.mediaDevices.getUserMedia(constraints);
    return stream.getVideoTracks()[0];
  }

  async function adoptVideoTrack(track, facingLabel, deviceIdLabel) {
    // Preserve the enabled state - if the user had their camera off we
    // keep it off after the swap and the tile avatar stays visible.
    var old = localStream && localStream.getVideoTracks()[0];
    var wantEnabled = true;
    if (old) {
      wantEnabled = old.enabled;
      try { localStream.removeTrack(old); } catch (e) {}
    }
    track.enabled = wantEnabled;
    localStream.addTrack(track);
    localVideo.srcObject = localStream;
    try { await localVideo.play(); } catch (e) {}
    if (pc) {
      var sender = pc.getSenders().find(function (s) { return s.track && s.track.kind === 'video'; });
      if (sender) await sender.replaceTrack(track);
    }
    currentFacing = facingLabel || '';
    try { localStorage.setItem(CAMERA_FACING_KEY, currentFacing); } catch (e) {}
    if (deviceIdLabel) try { localStorage.setItem(CAMERA_DEVICE_KEY, deviceIdLabel); } catch (e) {}
    applyMirrorForTrack(track);
    tileLocal.classList.toggle('dc-cam-off', !wantEnabled);
    // The outbound media-state event rides with the existing emitMediaState
    // path so the peer's UI reflects the right camera/enabled state too.
    emitMediaState();
  }

  async function flipCamera() {
    if (cameraSwitching) return;
    cameraSwitching = true;
    flipCameraBtn && flipCameraBtn.classList.add('is-busy');

    var cams = deviceCache.cams;
    var oldTrack = localStream && localStream.getVideoTracks()[0];
    var oldSettings = {};
    try { oldSettings = oldTrack ? oldTrack.getSettings() : {}; } catch (e) {}
    var oldFacing = oldSettings.facingMode || currentFacing || 'user';
    var oldDeviceId = oldSettings.deviceId || '';
    var wantFacing = nextFacing(oldFacing);

    // Attempt 1: facingMode exact
    try {
      var t1 = await tryOpenVideo({ video: { facingMode: { exact: wantFacing } } });
      await adoptVideoTrack(t1, wantFacing, '');
      log('camera flip ok (exact)', wantFacing);
      cameraSwitching = false;
      flipCameraBtn && flipCameraBtn.classList.remove('is-busy');
      return;
    } catch (err) {
      diagLog('flip exact failed', err && err.name, err && err.message);
    }

    // Attempt 2: facingMode ideal
    try {
      var t2 = await tryOpenVideo({ video: { facingMode: { ideal: wantFacing } } });
      await adoptVideoTrack(t2, wantFacing, '');
      log('camera flip ok (ideal)', wantFacing);
      cameraSwitching = false;
      flipCameraBtn && flipCameraBtn.classList.remove('is-busy');
      return;
    } catch (err) {
      diagLog('flip ideal failed', err && err.name, err && err.message);
    }

    // Attempt 3: cycle enumerated deviceId list
    try {
      if (cams.length < 2) throw new Error('no other camera enumerated');
      var idx = -1;
      for (var i = 0; i < cams.length; i++) if (cams[i].deviceId === oldDeviceId) { idx = i; break; }
      var nextIdx = (idx + 1) % cams.length;
      var nextId = cams[nextIdx].deviceId;
      var t3 = await tryOpenVideo({ video: { deviceId: { exact: nextId } } });
      await adoptVideoTrack(t3, '', nextId);
      log('camera flip ok (enum)', nextId);
    } catch (err) {
      log('camera flip failed (all paths)', err && err.name, err && err.message);
      showTileToast('Could not switch camera');
      // Re-open the old camera so the preview is never stuck on "Loading camera".
      try {
        var restore = oldDeviceId
          ? await navigator.mediaDevices.getUserMedia({ video: { deviceId: { exact: oldDeviceId } } })
          : await navigator.mediaDevices.getUserMedia({ video: true });
        var rt = restore.getVideoTracks()[0];
        rt.enabled = oldTrack ? oldTrack.enabled : true;
        if (oldTrack) { try { localStream.removeTrack(oldTrack); } catch (e) {} try { oldTrack.stop(); } catch (e) {} }
        localStream.addTrack(rt);
        localVideo.srcObject = localStream;
        try { await localVideo.play(); } catch (e) {}
        if (pc) {
          var ss = pc.getSenders().find(function (s) { return s.track && s.track.kind === 'video'; });
          if (ss) await ss.replaceTrack(rt);
        }
        applyMirrorForTrack(rt);
        tileLocal.classList.toggle('dc-cam-off', !rt.enabled);
      } catch (e2) { log('camera restore also failed', e2 && e2.message); }
    }
    cameraSwitching = false;
    flipCameraBtn && flipCameraBtn.classList.remove('is-busy');
  }

  function refreshFlipCameraBtn() {
    if (!flipCameraBtn) return;
    // A device list with zero labels before permission is granted still
    // reports its length, so we can use `.cams.length` here regardless.
    flipCameraBtn.hidden = (deviceCache.cams.length < 2);
  }

  if (flipCameraBtn) flipCameraBtn.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    flipCamera();
  });

  // --------------------------------------------------------------------
  // Device menus: open / close / outside-click, plus input level meter
  // --------------------------------------------------------------------
  function openDeviceMenu(which) {
    closeDeviceMenus();
    if (which === 'input') {
      inputMenu.hidden = false;
      micMenuBtn.setAttribute('aria-expanded', 'true');
      positionMenuAbove(inputMenu, micMenuBtn);
      startInputLevelMeter();
    } else if (which === 'output') {
      outputMenu.hidden = false;
      speakerMenuBtn.setAttribute('aria-expanded', 'true');
      positionMenuAbove(outputMenu, speakerMenuBtn);
    }
  }
  function closeDeviceMenus() {
    if (inputMenu && !inputMenu.hidden) { inputMenu.hidden = true; micMenuBtn.setAttribute('aria-expanded', 'false'); stopInputLevelMeter(); }
    if (outputMenu && !outputMenu.hidden) { outputMenu.hidden = true; speakerMenuBtn.setAttribute('aria-expanded', 'false'); }
  }
  function positionMenuAbove(menu, anchor) {
    var rect = anchor.getBoundingClientRect();
    menu.style.left = Math.max(8, rect.left + rect.width / 2 - menu.offsetWidth / 2) + 'px';
    // Draw above the control bar. menu.offsetHeight is read AFTER removing
    // `hidden`, so the first pass is correct.
    menu.style.top = Math.max(8, rect.top - menu.offsetHeight - 10) + 'px';
    var vw = window.innerWidth;
    var right = parseFloat(menu.style.left) + menu.offsetWidth;
    if (right > vw - 8) menu.style.left = (vw - menu.offsetWidth - 8) + 'px';
  }
  if (micMenuBtn) micMenuBtn.addEventListener('click', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!inputMenu.hidden) { closeDeviceMenus(); return; }
    renderInputMenu();
    openDeviceMenu('input');
  });
  if (speakerMenuBtn) speakerMenuBtn.addEventListener('click', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!outputMenu.hidden) { closeDeviceMenus(); return; }
    renderOutputMenu();
    openDeviceMenu('output');
  });
  document.addEventListener('pointerdown', function (e) {
    if (inputMenu.hidden && outputMenu.hidden) return;
    if (inputMenu.contains(e.target) || outputMenu.contains(e.target)) return;
    if (micMenuBtn.contains(e.target) || speakerMenuBtn.contains(e.target)) return;
    closeDeviceMenus();
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDeviceMenus();
  });

  // --- Input level meter: analyser that is NOT connected to destination.
  // Only runs while the Input menu is open. Context is created lazily and
  // CLOSED when the menu closes, so there is no always-running AudioContext
  // (we learned that from the beep bug).
  var meterCtx = null, meterAnalyser = null, meterSource = null, meterRaf = 0;
  function startInputLevelMeter() {
    stopInputLevelMeter();
    if (!localStream) return;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      meterCtx = new Ctx();
      meterSource = meterCtx.createMediaStreamSource(localStream);
      meterAnalyser = meterCtx.createAnalyser();
      meterAnalyser.fftSize = 512;
      meterSource.connect(meterAnalyser);
      // Deliberately NOT connected to destination - we only need samples.
    } catch (err) {
      log('meter setup failed', err && err.message);
      stopInputLevelMeter();
      return;
    }
    var buf = new Uint8Array(meterAnalyser.fftSize);
    function tick() {
      if (!meterAnalyser) return;
      meterAnalyser.getByteTimeDomainData(buf);
      var sum = 0;
      for (var i = 0; i < buf.length; i++) {
        var v = (buf[i] - 128) / 128;
        sum += v * v;
      }
      var rms = Math.sqrt(sum / buf.length);
      var pct = Math.min(100, Math.round(rms * 220));   // soft-clip so quiet voices read
      if (inputMeterFill) inputMeterFill.style.width = pct + '%';
      meterRaf = requestAnimationFrame(tick);
    }
    meterRaf = requestAnimationFrame(tick);
  }
  function stopInputLevelMeter() {
    if (meterRaf) { cancelAnimationFrame(meterRaf); meterRaf = 0; }
    try { if (meterSource) meterSource.disconnect(); } catch (e) {}
    try { if (meterAnalyser) meterAnalyser.disconnect(); } catch (e) {}
    meterSource = null; meterAnalyser = null;
    if (meterCtx) { try { meterCtx.close(); } catch (e) {} meterCtx = null; }
    if (inputMeterFill) inputMeterFill.style.width = '0%';
  }

  // ---------- Wake Lock (real: only helps if phone screen would sleep) ----------
  async function acquireWakeLock() {
    if (!('wakeLock' in navigator)) { log('wakeLock API not available'); return; }
    if (wakeLock) return;
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      log('wakeLock acquired');
      wakeLock.addEventListener('release', function () {
        log('wakeLock released by system');
        wakeLock = null;
      });
    } catch (err) { log('wakeLock request failed', err && err.message); }
  }
  async function releaseWakeLock() {
    if (!wakeLock) return;
    try { await wakeLock.release(); } catch (e) {}
    wakeLock = null;
  }

  // ---------- Silent keepalive audio (marginal: reduces suspension odds) ----------
  //
  // THIS WAS THE "CONSTANT FAINT BEEP". The original version ran a bare
  // OscillatorNode - whose default is a 440 Hz sine, a pure tone - into a
  // gain of 0.0001 and straight on to ctx.destination, with a comment
  // claiming that was "effectively silent". It is not. 0.0001 is about
  // -80 dBFS, which is plainly audible on a phone held at call volume in a
  // quiet room, and it ran for the entire duration of every call.
  //
  // A keepalive must never synthesise a tone. This one plays a zero-filled
  // looping buffer instead: real audio playback as far as the browser's
  // background-audio heuristics are concerned, but every sample is 0, so
  // there is nothing to hear even at full volume. The gain is also 0, so
  // both the source and the path to the speakers are silent independently.
  function startSilentKeepalive() {
    if (silentCtx) return;
    try {
      silentCtx = new (window.AudioContext || window.webkitAudioContext)();
      // createBuffer returns a zero-filled buffer; we deliberately never
      // write to it. One second of silence, looped.
      var buf = silentCtx.createBuffer(1, silentCtx.sampleRate, silentCtx.sampleRate);
      silentSrc = silentCtx.createBufferSource();
      silentSrc.buffer = buf;
      silentSrc.loop = true;
      var gain = silentCtx.createGain();
      gain.gain.value = 0;
      silentSrc.connect(gain);
      gain.connect(silentCtx.destination);
      silentSrc.start();
      log('silent keepalive started (zero-filled buffer)');
    } catch (err) { log('silent keepalive failed', err && err.message); silentCtx = null; }
  }
  function stopSilentKeepalive() {
    try { if (silentSrc) silentSrc.stop(); } catch (e) {}
    try { if (silentCtx) silentCtx.close(); } catch (e) {}
    silentSrc = null;
    silentCtx = null;
  }

  // ---------- Visibility API (real: try to recover when returning to tab) ----------
  document.addEventListener('visibilitychange', function () {
    log('EVENT visibilitychange ->', document.visibilityState);
    if (document.visibilityState === 'hidden') {
      wasInCallBeforeHidden = (callState === 'in-call');
    } else if (document.visibilityState === 'visible') {
      // Re-acquire wake lock if it got dropped while hidden
      if (callState === 'in-call') acquireWakeLock();
      // If we were in a call and it seems to have died, try to recover
      if (wasInCallBeforeHidden && pc) {
        var s = pc.connectionState;
        if (s === 'disconnected' || s === 'failed' || s === 'closed') {
          log('post-visibility check: connection is', s, ', attempting ICE restart');
          tryIceRestart();
        }
      }
      wasInCallBeforeHidden = false;
    }
  });

  async function tryIceRestart() {
    if (!pc || role !== 'caller') return; // only caller can create restart offers cleanly
    try {
      log('creating ICE-restart offer');
      var offer = await pc.createOffer({ iceRestart: true });
      await pc.setLocalDescription(offer);
      socket.emit('signal', { type: 'offer', sdp: pc.localDescription });
    } catch (err) { log('ICE restart error', err && err.message); }
  }

  // ---------- PC ----------
  function createPeerConnection() {
    // Single choke point for teardown. Three call sites used to assign `pc`
    // and only endCall() closed the old one, so a reconnect mid-call left a
    // dead RTCPeerConnection alive: it kept its camera tracks and, worse,
    // its event handlers kept firing and overwriting the status of the new
    // connection. Close here and nowhere else has to remember.
    if (pc) {
      log('closing previous peer connection before creating a new one');
      try { pc.close(); } catch (e) {}
      pc = null;
    }
    clearIceTimeout();
    pcGeneration++;
    var myGeneration = pcGeneration;
    // Handlers from an older connection must not touch shared UI state.
    var isCurrent = function () { return myGeneration === pcGeneration; };

    var summary = iceServers.map(function (s) {
      return { urls: s.urls, hasAuth: !!(s.username && s.credential) };
    });
    log('createPeerConnection gen=' + myGeneration + ' iceServers=', JSON.stringify(summary));
    var conn = new RTCPeerConnection({ iceServers: iceServers });
    localCandCount = 0;
    remoteCandCount = 0;
    makingOffer = false;
    ignoreOffer = false;
    canRenegotiate = false;
    remoteStreams = Object.create(null);
    remoteScreenStreamId = null;

    var trackCount = 0;
    localStream.getTracks().forEach(function (track) {
      conn.addTrack(track, localStream);
      trackCount++;
      log('addTrack kind=', track.kind, 'label=', track.label, 'enabled=', track.enabled);
    });
    log('added tracks total=', trackCount);

    conn.ontrack = function (e) {
      log('EVENT ontrack kind=', e.track && e.track.kind, 'streams=', e.streams && e.streams.length);
      if (!e.streams || !e.streams[0]) return;
      var stream = e.streams[0];
      remoteStreams[stream.id] = stream;
      // A stream can end up here before OR after the socket message naming
      // it as the screen, so routing is recomputed from scratch either way
      // rather than being decided at arrival time.
      stream.addEventListener('removetrack', function () { routeRemoteStreams(); });
      routeRemoteStreams();
    };

    conn.onicecandidate = function (e) {
      if (e.candidate) {
        localCandCount++;
        log('EVENT icecandidate LOCAL #' + localCandCount, 'type=' + e.candidate.type, 'proto=' + e.candidate.protocol);
        socket.emit('signal', { type: 'candidate', candidate: e.candidate });
      } else {
        log('EVENT icecandidate LOCAL null (gathering complete). Total=', localCandCount);
      }
    };
    conn.onicecandidateerror = function (e) {
      log('EVENT icecandidateerror url=', e.url, 'code=', e.errorCode, 'text=', e.errorText);
    };
    conn.oniceconnectionstatechange = function () {
      if (!isCurrent()) return;
      log('EVENT iceconnectionstatechange ->', conn.iceConnectionState);
      if (conn.iceConnectionState === 'checking') setStatus('Connecting...', 'connecting');
      else if (conn.iceConnectionState === 'connected' || conn.iceConnectionState === 'completed') setStatus('Connected', 'connected');
      else if (conn.iceConnectionState === 'failed') setStatus('Connection failed', 'error');
      else if (conn.iceConnectionState === 'disconnected') setStatus('Reconnecting...', 'connecting');
    };
    conn.onicegatheringstatechange = function () { log('EVENT icegatheringstatechange ->', conn.iceGatheringState); };
    conn.onsignalingstatechange = function () { log('EVENT signalingstatechange ->', conn.signalingState); };
    conn.onconnectionstatechange = function () {
      if (!isCurrent()) { log('ignoring state from stale gen', myGeneration); return; }
      log('EVENT connectionstatechange ->', conn.connectionState);
      if (conn.connectionState === 'connected') {
        clearIceTimeout();
        iceRetried = false;
        setStatus('Connected', 'connected');
        startCallTimer();
        reportSelectedPair(conn);
        if (noteCallActivity) noteCallActivity('call connected', false);
        party('burst');            // BIRTHDAY: celebrate the connection
      } else if (conn.connectionState === 'failed') {
        clearIceTimeout();
        setStatus('Connection failed', 'error');
      } else if (conn.connectionState === 'disconnected') {
        setStatus('Disconnected', 'error');
      }
    };
    // ---- Renegotiation (perfect negotiation) ----
    // Needed from the moment a screen share adds a second video track: the
    // original flow only ever did one offer/answer at call setup.
    //
    // `canRenegotiate` stays false until the FIRST exchange has completed.
    // Without it, addTrack() during this very function fires
    // negotiationneeded and races the explicit createOffer() in the
    // call-accept handler, producing two offers for one call.
    conn.onnegotiationneeded = async function () {
      log('EVENT negotiationneeded (canRenegotiate=' + canRenegotiate + ')');
      if (!canRenegotiate) return;
      try {
        makingOffer = true;
        await conn.setLocalDescription();
        log('-> emit renegotiation offer');
        socket.emit('signal', { type: 'offer', sdp: conn.localDescription });
      } catch (err) {
        log('renegotiation failed:', err && err.message);
      } finally {
        makingOffer = false;
      }
    };

    return conn;
  }

  // Remote streams, keyed by the id the sender gave them. Which one is the
  // screen is told to us over the socket, because stream ids are the only
  // stable handle both sides agree on.
  var remoteStreams = Object.create(null);
  var remoteScreenStreamId = null;
  var peerScreenHasAudio = false;

  function routeRemoteStreams() {
    var ids = Object.keys(remoteStreams);
    var camera = null, screen = null;
    ids.forEach(function (id) {
      var s = remoteStreams[id];
      // A stream whose tracks have all gone is stale (peer stopped sharing).
      if (!s.getTracks().length) { delete remoteStreams[id]; return; }
      if (id === remoteScreenStreamId) screen = s; else camera = s;
    });

    if (camera) {
      if (remoteVideo.srcObject !== camera) {
        remoteVideo.srcObject = camera;
        remoteAudio.srcObject = camera;
        startVoiceActivityDetection(camera);
      }
      hasRemoteMedia = true;
    } else {
      remoteVideo.srcObject = null;
      remoteAudio.srcObject = null;
      hasRemoteMedia = false;
    }

    // The remote screen wins the screen tile over our own local preview:
    // if they are sharing, that is what you want to be looking at.
    if (screen) {
      if (screenVideo.srcObject !== screen) screenVideo.srcObject = screen;
      // Screen audio rides on the screen stream, so this element must not
      // be muted - unlike the local preview, which would echo.
      screenTileLabel.textContent = peerName + "'s screen";
      hasScreenMedia = true;
      applyScreenVolume();
      refreshScreenVolumeUI();
    } else if (!localScreenStream) {
      screenVideo.srcObject = null;
      hasScreenMedia = false;
    }

    log('routeRemoteStreams camera=' + !!camera + ' screen=' + !!screen);
    refreshStage();
  }

  async function flushPendingCandidates() {
    if (pendingCandidates.length) log('flushing', pendingCandidates.length, 'queued ICE candidates');
    while (pendingCandidates.length) {
      var c = pendingCandidates.shift();
      try { await pc.addIceCandidate(c); } catch (e) { log('flush addIceCandidate error', e && e.message); }
    }
  }

  async function startCall() {
    party('dismissSplash');   // BIRTHDAY: get the splash out of the way to call
    if (!localStream) await initMedia();
    t0 = Date.now();
    role = 'caller';
    log('startCall clicked, becoming CALLER, sending call-request');
    setCallState('calling');
    var whom = (peerName && peerName !== 'Peer') ? peerName : 'peer';
    setStatus('Calling ' + whom + '...', 'connecting');
    socket.emit('call-request');
  }

  // Briefly show who ended the call before dropping back to the menu.
  var endedToastTimer = 0;
  function showEndedToast(whoName, isSelf) {
    if (!endedToast) return;
    var label = isSelf ? 'You ended the call' : (whoName + ' ended the call');
    endedAvatar.textContent = initialOf(isSelf ? myName : whoName);
    endedAvatar.style.background = colorForName(isSelf ? myName : whoName);
    endedText.textContent = label;
    endedToast.hidden = false;
    log('ended toast:', label);
    if (endedToastTimer) clearTimeout(endedToastTimer);
    endedToastTimer = setTimeout(function () {
      endedToast.hidden = true;
      endedToastTimer = 0;
    }, 2200);
  }

  // endedBy: omit for silent teardown, or pass { name, isSelf } to show the toast.
  async function endCall(notifyPeer, endedBy) {
    if (notifyPeer) socket.emit('call-end');
    if (pc) { try { pc.close(); } catch (e) {} pc = null; }
    remoteVideo.srcObject = null;
    remoteAudio.srcObject = null;
    hasRemoteMedia = false;
    remoteStreams = Object.create(null);
    remoteScreenStreamId = null;
    canRenegotiate = false;
    makingOffer = false;
    pendingCandidates = [];
    role = 'none';
    tileRemote.classList.remove('dc-speaking');
    tileLocal.classList.remove('dc-speaking');
    tileRemote.classList.remove('dc-peer-landscape');
    stopVoiceActivityDetection();
    closeFloatingWindow();
    setCallState('idle');
    setStatus('Ready', 'ready');
    if (endedBy) showEndedToast(endedBy.name, endedBy.isSelf);
  }

  callBtn.addEventListener('click', startCall);
  endBtn.addEventListener('click', function () {
    var wasConnected = (callState === 'in-call');

    // During a live call one tap only arms it: an accidental press against
    // an ear is the exact problem this whole feature exists for. Ringing or
    // dialling still ends on the first tap, where a misfire costs nothing.
    if (wasConnected && !hangupArmed) {
      armHangup();
      log('hang-up armed, waiting for confirming tap');
      return;
    }

    disarmHangup();
    endCall(true, wasConnected ? { name: myName, isSelf: true } : null);
  });
  settingsBtn.addEventListener('click', function () { settingsPanel.hidden = !settingsPanel.hidden; });

  leaveBtn.addEventListener('click', function () {
    log('LEAVE button clicked - returning to cover');
    // 1) End any active call cleanly first
    if (callState === 'in-call' || callState === 'calling' || callState === 'ringing') {
      endCall(true);
    }
    // 2) Release local media so the browser tab drops the camera indicator
    if (localStream) {
      try { localStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
      localStream = null;
      hasLocalMedia = false;
    }
    if (localVideo) localVideo.srcObject = null;
    // 3) Disconnect socket so we don't stay in presence
    try { socket.disconnect(); } catch (e) {}
    // 4) Hide call view, show cover
    var callViewEl = document.getElementById('workspace-view');
    var notesViewEl = document.getElementById('notes-view');
    if (callViewEl) callViewEl.hidden = true;
    if (notesViewEl) notesViewEl.hidden = false;
    // Clear the unlock token so a re-entry requires the passphrase again
    try { delete window.__SESSION_KEY; } catch (e) { window.__SESSION_KEY = undefined; }
  });

  acceptBtn.addEventListener('click', async function () {
    t0 = Date.now();
    role = 'callee';
    log('accept clicked, becoming CALLEE');
    incomingCall.hidden = true;
    party('dismissSplash');   // BIRTHDAY: a live call outranks the splash
    if (!localStream) await initMedia();
    await fetchIceConfig();
    log('emitting call-accept');
    socket.emit('call-accept');
    log('creating PC as callee (waiting for offer from caller)');
    pc = createPeerConnection();
    setCallState('in-call');
    setStatus('Connecting...', 'connecting');
  });

  declineBtn.addEventListener('click', function () {
    log('decline clicked');
    incomingCall.hidden = true;
    socket.emit('call-decline');
    role = 'none';
    setCallState('idle');
    setStatus('Ready', 'ready');
  });

  muteBtn.addEventListener('click', function () {
    if (!localStream) return;
    var track = localStream.getAudioTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    muteBtn.classList.toggle('dc-ctrl-off', !track.enabled);
    muteBtn.innerHTML = track.enabled ? ICONS.mic : ICONS.micOff;
    muteBtn.title = track.enabled ? 'Mute' : 'Unmute';
    refreshLockMic();
  });

  cameraBtn.addEventListener('click', function () {
    if (!localStream) return;
    var track = localStream.getVideoTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    cameraBtn.classList.toggle('dc-ctrl-off', !track.enabled);
    cameraBtn.innerHTML = track.enabled ? ICONS.cam : ICONS.camOff;
    cameraBtn.title = track.enabled ? 'Camera off' : 'Camera on';
    tileLocal.classList.toggle('dc-cam-off', !track.enabled);
    emitMediaState();
  });

  // ---------- MediaSession API ----------
  // Real browsers (Chrome / Safari) treat pages with an active MediaSession
  // more leniently for background audio. This is best-effort - see notes.
  //
  // Metadata is intentionally generic ("Notes", no artist, no artwork): it
  // shows up in the OS media controls and in Chrome's auto-PiP window title,
  // and it must not reveal the real app or anyone's name.
  function setupMediaSession() {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: 'Notes',
        artist: '',
        album: '',
        artwork: []
      });
      navigator.mediaSession.playbackState = 'playing';
      // Provide no-op handlers so the browser knows the app "owns" playback.
      ['play', 'pause', 'stop'].forEach(function (a) {
        try { navigator.mediaSession.setActionHandler(a, function () {}); } catch (e) {}
      });
      // Chrome's auto-PiP for video conferencing: if an
      // "enterpictureinpicture" action handler is registered, Chrome may call
      // it when the user switches tabs or apps during an active call. Older
      // browsers throw NotSupportedError on the setActionHandler call and we
      // silently fall back to the visibilitychange and Pop-out paths.
      try {
        navigator.mediaSession.setActionHandler('enterpictureinpicture', function () {
          openFloatingWindow('mediaSession-enter-pip');
        });
      } catch (e) { /* older browser - fine */ }
      log('MediaSession registered');
    } catch (err) { log('MediaSession setup failed', err && err.message); }
  }
  function tearDownMediaSession() {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = 'none';
      try { navigator.mediaSession.setActionHandler('enterpictureinpicture', null); } catch (e) {}
    } catch (e) {}
  }

  function emitMediaState() {
    var vid = localStream && localStream.getVideoTracks()[0];
    var aud = localStream && localStream.getAudioTracks()[0];
    var state = {
      camera: !!(vid && vid.enabled && vid.readyState === 'live'),
      mic: !!(aud && aud.enabled && aud.readyState === 'live'),
      // Orientation travels as data rather than being inferred from the
      // video's own dimensions: phone cameras often keep producing frames
      // in their native sensor orientation when the device rotates, so the
      // track size alone does not say which way up the person is.
      orientation: currentOrientation()
    };
    socket.emit('media-state', state);
    log('-> emit media-state', JSON.stringify(state));
  }

  function currentOrientation() {
    // Angle-based where available; the aspect of the viewport is a sound
    // fallback and is what desktop browsers report usefully anyway.
    var angle = (screen.orientation && typeof screen.orientation.angle === 'number')
      ? screen.orientation.angle
      : (typeof window.orientation === 'number' ? window.orientation : null);
    if (angle === 90 || angle === -90 || angle === 270) return 'landscape';
    if (angle === 0 || angle === 180) return 'portrait';
    return window.innerWidth >= window.innerHeight ? 'landscape' : 'portrait';
  }

  // Tell the peer as soon as the device turns, not only when a track
  // changes - rotating the phone is exactly the moment it matters.
  function announceOrientation() {
    if (callState === 'in-call') emitMediaState();
  }
  window.addEventListener('orientationchange', function () { setTimeout(announceOrientation, 300); });
  if (screen.orientation && screen.orientation.addEventListener) {
    screen.orientation.addEventListener('change', function () { setTimeout(announceOrientation, 300); });
  }
  window.addEventListener('resize', (function () {
    var t = 0, last = currentOrientation();
    return function () {
      clearTimeout(t);
      t = setTimeout(function () {
        var now = currentOrientation();
        if (now !== last) { last = now; announceOrientation(); }
      }, 300);
    };
  })());

  function refreshPresenceUI(peers) {
    var others = peers.filter(function (p) { return p.id !== socket.id; });
    var otherParticipants = others.filter(function (p) { return p.isParticipant; });

    // Header pill (compact summary)
    if (otherParticipants.length > 0) {
      peerName = otherParticipants[0].name || 'Peer';
      applyIdentity();
      presenceText.textContent = peerName + ' online';
      presencePill.classList.add('dc-presence-online');
      if (callState === 'in-call') setupMediaSession();
    } else {
      presenceText.textContent = others.length ? (others.length + ' waiting') : 'Only you online';
      presencePill.classList.remove('dc-presence-online');
    }

    // Full centered presence list (pre-call)
    presenceListItems.innerHTML = '';
    // Sort: self first, then participants, then observers
    var sorted = peers.slice().sort(function (a, b) {
      if (a.id === socket.id) return -1;
      if (b.id === socket.id) return 1;
      if (a.isParticipant !== b.isParticipant) return a.isParticipant ? -1 : 1;
      return (a.name || '').localeCompare(b.name || '');
    });
    sorted.forEach(function (p) {
      var isMe = p.id === socket.id;
      var li = document.createElement('li');
      li.className = 'dc-presence-item' +
        (p.isParticipant ? '' : ' dc-presence-item-observer') +
        (isMe ? ' dc-presence-item-me' : '');
      var av = document.createElement('span');
      av.className = 'dc-presence-item-avatar';
      av.textContent = initialOf(p.name);
      av.style.background = colorForName(p.name);
      var nm = document.createElement('span');
      nm.className = 'dc-presence-item-name';
      nm.textContent = p.name + (isMe ? ' (you)' : '');
      var badge = document.createElement('span');
      badge.className = 'dc-presence-item-badge';
      badge.textContent = p.isParticipant ? 'in call room' : 'observing';
      li.appendChild(av);
      li.appendChild(nm);
      li.appendChild(badge);

      // Safety net for a session the automatic takeover did not catch.
      if (!isMe) {
        var kick = document.createElement('button');
        kick.type = 'button';
        kick.className = 'dc-presence-item-kick';
        kick.textContent = '✕';
        kick.title = 'Disconnect this session';
        kick.setAttribute('aria-label', 'Disconnect ' + p.name);
        kick.addEventListener('click', function (ev) {
          ev.stopPropagation();
          var ok = window.confirm('Disconnect the session "' + p.name +
            '"? Use this only if a stale session is stuck.');
          if (!ok) return;
          log('kick requested for', p.id, p.name);
          socket.emit('kick', { id: p.id });
        });
        li.appendChild(kick);
      }

      presenceListItems.appendChild(li);
    });

    refreshStage();
  }

  // ---------- ICE watchdog + reconnect teardown ----------
  // A call that signals perfectly but never connects used to sit on
  // "Connecting..." forever: nothing watched for ICE failing to establish.
  var ICE_TIMEOUT_MS = 15000;
  var iceTimer = 0;
  var iceRetried = false;
  var pcGeneration = 0;

  function clearIceTimeout() {
    if (iceTimer) { clearTimeout(iceTimer); iceTimer = 0; }
  }

  function armIceTimeout() {
    clearIceTimeout();
    var gen = pcGeneration;
    iceTimer = setTimeout(function () {
      iceTimer = 0;
      if (gen !== pcGeneration) return;                  // superseded
      if (!pc) return;
      var st = pc.connectionState;
      if (st === 'connected' || st === 'completed') return;

      if (!iceRetried && role === 'caller') {
        // One ICE restart before giving up. Only the caller does this, so
        // the two sides cannot both restart and collide.
        iceRetried = true;
        log('ICE watchdog: still ' + st + ' after ' + ICE_TIMEOUT_MS + 'ms - retrying with an ICE restart');
        setStatus('Reconnecting...', 'connecting');
        tryIceRestart();
        armIceTimeout();
      } else {
        log('ICE watchdog: still ' + st + ' after timeout - giving up');
        setStatus('Connection failed', 'error');
        reportIceOutcome('timeout', st);
      }
    }, ICE_TIMEOUT_MS);
  }

  // ---------- Report the selected candidate pair ----------
  // Tells us whether a call went direct (host/srflx) or through the relay,
  // which is the question we could not answer after the fact.
  async function reportSelectedPair(conn) {
    try {
      var stats = await conn.getStats();
      var pairs = [], locals = {}, remotes = {};
      stats.forEach(function (r) {
        if (r.type === 'candidate-pair') pairs.push(r);
        else if (r.type === 'local-candidate') locals[r.id] = r;
        else if (r.type === 'remote-candidate') remotes[r.id] = r;
      });
      var sel = pairs.find(function (p) { return p.nominated && p.state === 'succeeded'; }) ||
                pairs.find(function (p) { return p.state === 'succeeded'; });
      if (!sel) { log('no selected candidate pair in stats'); return; }

      var L = locals[sel.localCandidateId] || {};
      var R = remotes[sel.remoteCandidateId] || {};
      var info = {
        localType: L.candidateType || '?',
        remoteType: R.candidateType || '?',
        protocol: L.protocol || '?',
        relayProtocol: L.relayProtocol || null,
        localAddress: L.address || null,
        remoteAddress: R.address || null,
        rtt: sel.currentRoundTripTime || null,
        bytesSent: sel.bytesSent || 0,
        bytesReceived: sel.bytesReceived || 0
      };
      log('SELECTED PAIR', JSON.stringify(info));
      socket.emit('call-stats', {
        kind: 'selected-pair',
        role: role,
        iceSource: iceSourceLabel,
        pair: info
      });
    } catch (err) {
      log('reportSelectedPair failed:', err && err.message);
    }
  }

  function reportIceOutcome(outcome, state) {
    try {
      socket.emit('call-stats', {
        kind: 'ice-outcome',
        role: role,
        iceSource: iceSourceLabel,
        outcome: outcome,
        connectionState: state || (pc && pc.connectionState) || 'none'
      });
    } catch (e) {}
  }

  // ---------- Reconnect teardown ----------
  // The socket dropping mid-call almost always means the media path died
  // too. Tear the peer connection down here so the re-dial starts clean
  // instead of reusing or orphaning a dead one.
  socket.on('disconnect', function (reason) {
    log('socket disconnect reason=', reason, 'callState=', callState);
    clearIceTimeout();
    if (pc) {
      log('tearing down peer connection after socket drop');
      try { pc.close(); } catch (e) {}
      pc = null;
      pcGeneration++;          // invalidate the dead connection's handlers
    }
    pendingCandidates = [];
    hasRemoteMedia = false;
    if (callState === 'in-call' || callState === 'calling') {
      setStatus('Reconnecting...', 'connecting');
      refreshStage();
    }
  });

  // ============================================================
  // Call screen lock
  // A phone held against an ear must not be able to hang up, mute,
  // expand a tile or navigate away by accident.
  // ============================================================
  var lockOverlay = document.getElementById('lock-overlay');
  var lockBtn = document.getElementById('lock-btn');
  var lockHold = document.getElementById('lock-hold');
  var lockRing = document.getElementById('lock-ring');
  var lockIcon = document.getElementById('lock-icon');
  var lockHint = document.getElementById('lock-hint');
  var lockPeer = document.getElementById('lock-peer');
  var lockTimerEl = document.getElementById('lock-timer');
  var lockMic = document.getElementById('lock-mic');
  var lockMicIcon = document.getElementById('lock-mic-icon');
  var lockMicText = document.getElementById('lock-mic-text');
  var autolockSelect = document.getElementById('autolock-select');

  var isLocked = false;
  var HOLD_MS = 1500;

  // ---- call timer ----
  // Nothing tracked call duration before; the lock screen needs it, and it
  // is the only thing on an otherwise black screen that proves the call is
  // still alive.
  var callConnectedAt = 0;
  var callTimerInterval = 0;

  function formatDuration(ms) {
    var total = Math.floor(ms / 1000);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    function pad(n) { return n < 10 ? '0' + n : String(n); }
    return (h > 0 ? pad(h) + ':' : '') + pad(m) + ':' + pad(s);
  }

  function startCallTimer() {
    if (callConnectedAt) return;        // already running
    callConnectedAt = Date.now();
    clearInterval(callTimerInterval);
    callTimerInterval = setInterval(function () {
      if (!callConnectedAt) return;
      lockTimerEl.textContent = formatDuration(Date.now() - callConnectedAt);
    }, 1000);
    lockTimerEl.textContent = '00:00';
  }

  function stopCallTimer() {
    clearInterval(callTimerInterval);
    callTimerInterval = 0;
    callConnectedAt = 0;
  }

  // ---- mute indicator (the mute button is unreachable while locked) ----
  function refreshLockMic() {
    var track = localStream && localStream.getAudioTracks()[0];
    var on = !!(track && track.enabled);
    lockMicIcon.innerHTML = on ? ICONS.micSmall : ICONS.micOffSmall;
    lockMicText.textContent = on ? 'Mic on' : 'Muted';
    lockMic.classList.toggle('is-muted', !on);
  }

  // ---- lock / unlock ----
  function lockScreen(reason) {
    if (isLocked || callState !== 'in-call') return;
    isLocked = true;
    cancelHold();
    refreshLockMic();
    lockPeer.textContent = peerName;
    lockTimerEl.textContent = callConnectedAt ? formatDuration(Date.now() - callConnectedAt) : '00:00';
    lockOverlay.hidden = false;
    clearAutoLockTimer();            // no point idling while already locked
    // The lock is a privacy screen; the floating window would defeat the
    // purpose of hiding the call under it. Close any open PiP and keep
    // openFloatingWindow() blocked while isLocked is true.
    closeFloatingWindow('screen locked');
    refreshPopOutBtn();
    // Diagnostic: silent unless localStorage notes.diag === '1'. Says WHY it
    // locked, when, and how long since the last thing that counted as
    // activity - enough to tell a manual lock from a timer with no input.
    log('LOCK reason=' + (reason || 'unknown') +
        ' at=' + new Date().toISOString() +
        ' idleFor=' + ((Date.now() - lastActivityAt) / 1000).toFixed(1) + 's' +
        ' lastActivity=' + lastActivityKind);
  }

  function unlockScreen(reason) {
    if (!isLocked) return;
    isLocked = false;
    cancelHold();
    lockOverlay.hidden = true;
    log('screen unlocked (' + (reason || 'gesture') + ')');
    scheduleAutoLock();              // start idling again
    refreshPopOutBtn();               // Pop-out is usable again
  }

  lockBtn.addEventListener('click', function () { lockScreen('manual button'); });

  // ---- press-and-hold to unlock ----
  // Chosen over slide-to-unlock deliberately: a horizontal drag near a
  // screen edge can be swallowed by Android's back-navigation gesture,
  // which is exactly what the navigation guard below is trying to prevent.
  // A stationary hold uses one pointer and cannot be mistaken for a scroll
  // or a swipe.
  var RING_R = 62;
  var RING_LEN = 2 * Math.PI * RING_R;
  lockRing.style.strokeDasharray = RING_LEN;
  lockRing.style.strokeDashoffset = RING_LEN;
  lockRing.style.transition = 'none';

  var holdTimer = 0;
  var holding = false;
  var holdPointerId = null;

  // The unlock is driven by setTimeout, NOT by the ring animation.
  // requestAnimationFrame is throttled hard in a backgrounded or
  // power-saving tab (measured at 3fps in testing), and a lock you cannot
  // get out of because the render loop stalled is the worst possible
  // failure for this feature. The ring is a CSS transition, so it is
  // purely cosmetic: if it stutters, the unlock still fires on time.
  function cancelHold() {
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0; }
    holding = false;
    holdPointerId = null;
    lockHold.classList.remove('is-holding');
    lockRing.style.transition = 'none';
    lockRing.style.strokeDashoffset = RING_LEN;
    // Force a reflow so the next hold animates from full again instead of
    // inheriting the cancelled transition.
    void lockRing.getBoundingClientRect();
    lockHint.textContent = 'Press and hold to unlock';
  }

  function beginHold(e) {
    if (!isLocked) return;
    e.preventDefault();
    if (holding) return;
    holding = true;
    holdPointerId = e.pointerId;
    lockHold.classList.add('is-holding');
    lockHint.textContent = 'Keep holding...';

    lockRing.style.transition = 'stroke-dashoffset ' + HOLD_MS + 'ms linear';
    lockRing.style.strokeDashoffset = 0;

    holdTimer = setTimeout(function () {
      holdTimer = 0;
      if (!holding || !isLocked) return;
      unlockScreen('hold');
    }, HOLD_MS);
  }

  function endHold(e) {
    if (holdPointerId !== null && e && e.pointerId !== holdPointerId) return;
    if (holding) cancelHold();
  }

  lockHold.addEventListener('pointerdown', beginHold);
  lockHold.addEventListener('pointerup', endHold);
  lockHold.addEventListener('pointercancel', endHold);
  lockHold.addEventListener('pointerleave', endHold);

  // Everything that is not the hold target is swallowed, so a cheek or a
  // stray finger cannot reach anything underneath.
  lockOverlay.addEventListener('pointerdown', function (e) {
    if (lockHold.contains(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
  });
  lockOverlay.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  lockOverlay.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
  lockOverlay.addEventListener('dblclick', function (e) { e.preventDefault(); });

  // ---- auto-lock ----
  //
  // This used to default to 10 SECONDS on any touch device, and only
  // pointerdown / keydown / wheel counted as activity. In a video call you
  // look at the screen without touching it, so the timer ran out roughly
  // every 10 seconds and the screen locked itself over and over.
  //
  // It now defaults to OFF everywhere - the manual lock button is the
  // reliable way to do this and it is one tap - and the shortest timeout
  // offered is a minute. Anything that shows you are present postpones it:
  // pointer, touch, mouse movement, keyboard, wheel, scroll, typing, plus
  // call and chat events. An old stored value of 5/10/30 no longer matches
  // any option, so the existing selectedIndex guard below migrates those
  // devices to Off on their own.
  var AUTOLOCK_KEY = 'notes.autolock';
  var autoLockTimer = 0;
  var lastActivityAt = Date.now();
  var lastActivityKind = 'page load';
  var lastRescheduleAt = 0;

  function autoLockSeconds() {
    var v = parseInt(autolockSelect.value, 10);
    return isNaN(v) ? 0 : v;
  }

  function clearAutoLockTimer() {
    if (autoLockTimer) { clearTimeout(autoLockTimer); autoLockTimer = 0; }
  }

  function scheduleAutoLock() {
    clearAutoLockTimer();
    var secs = autoLockSeconds();
    if (!secs || isLocked || callState !== 'in-call') return;
    autoLockTimer = setTimeout(function () {
      autoLockTimer = 0;
      if (callState === 'in-call' && !isLocked) lockScreen('idle ' + secs + 's');
    }, secs * 1000);
  }

  // Single funnel for "the user is still here". Continuous streams like
  // pointermove and scroll are throttled to one reschedule per second so a
  // moving mouse does not churn a timer hundreds of times.
  function noteActivity(kind, continuous) {
    var now = Date.now();
    lastActivityAt = now;
    lastActivityKind = kind;
    if (isLocked) return;             // the overlay owns input while locked
    if (continuous && now - lastRescheduleAt < 1000) return;
    lastRescheduleAt = now;
    scheduleAutoLock();
  }
  // Exposed so call/chat code can report activity without reaching into the
  // auto-lock internals. `var` matters: this file is strict mode, so a bare
  // assignment here would throw ReferenceError. It is hoisted to the top of
  // the module IIFE, and every caller is an event handler that runs after
  // this line, but they still null-check it.
  var noteCallActivity = noteActivity;

  // Discrete, deliberate input.
  ['pointerdown', 'keydown', 'wheel', 'touchstart', 'input', 'change', 'click'].forEach(function (evt) {
    callView.addEventListener(evt, function () { noteActivity(evt, false); }, true);
  });
  // Continuous input: still presence, just throttled.
  ['pointermove', 'mousemove', 'touchmove', 'scroll'].forEach(function (evt) {
    callView.addEventListener(evt, function () { noteActivity(evt, true); }, true);
  });

  (function initAutoLock() {
    var saved = null;
    try { saved = localStorage.getItem(AUTOLOCK_KEY); } catch (e) {}
    // Off by default on every device. Being locked out of a call you are
    // watching is worse than having to tap the lock button yourself.
    if (saved === null) saved = '0';
    autolockSelect.value = saved;
    if (autolockSelect.selectedIndex < 0) autolockSelect.value = '0';
  })();

  autolockSelect.addEventListener('change', function () {
    try { localStorage.setItem(AUTOLOCK_KEY, autolockSelect.value); } catch (e) {}
    log('auto-lock set to', autolockSelect.value + 's');
    scheduleAutoLock();
  });

  // ---- accidental exit protection ----
  // Tab close / reload confirmation.
  window.addEventListener('beforeunload', function (e) {
    if (callState === 'in-call' || callState === 'calling') {
      e.preventDefault();
      e.returnValue = '';
      return '';
    }
  });

  // Android back button: keep a spare history entry while a call is up, so
  // a back gesture consumes that instead of leaving the page.
  var historyGuarded = false;
  function armHistoryGuard() {
    if (historyGuarded) return;
    historyGuarded = true;
    try { history.pushState({ callGuard: true }, ''); } catch (e) {}
    log('history guard armed');
  }
  function disarmHistoryGuard() { historyGuarded = false; }

  window.addEventListener('popstate', function () {
    if (callState !== 'in-call' && callState !== 'calling') return;
    // Put the entry straight back so the page is never left mid-call.
    try { history.pushState({ callGuard: true }, ''); } catch (e) {}
    if (isLocked) return;            // stay quiet while locked
    setStatus('Back is blocked during a call', 'connecting');
    setTimeout(function () {
      if (callState === 'in-call') setStatus('Connected', 'connected');
    }, 2000);
    log('back navigation blocked during call');
  });

  // ---- hang up needs confirming ----
  // Tapping this by accident is the whole reason the lock exists, so one
  // tap arms it and a second within 3s actually hangs up.
  var HANGUP_CONFIRM_MS = 3000;
  var hangupArmed = false;
  var hangupTimer = 0;
  var hangupHint = null;

  function disarmHangup() {
    hangupArmed = false;
    if (hangupTimer) { clearTimeout(hangupTimer); hangupTimer = 0; }
    endBtn.classList.remove('dc-ctrl-confirm');
    if (hangupHint && hangupHint.parentNode) hangupHint.parentNode.removeChild(hangupHint);
    hangupHint = null;
  }

  function armHangup() {
    hangupArmed = true;
    endBtn.classList.add('dc-ctrl-confirm');
    hangupHint = document.createElement('div');
    hangupHint.className = 'dc-confirm-hint';
    hangupHint.textContent = 'Tap again to hang up';
    endBtn.parentNode.appendChild(hangupHint);
    hangupTimer = setTimeout(function () {
      hangupTimer = 0;
      disarmHangup();
      log('hang-up confirmation expired');
    }, HANGUP_CONFIRM_MS);
  }

  // ============================================================
  // C. Screen-share audio level, independent of the peer's voice
  // ============================================================
  var SCREEN_VOLUME_KEY = 'notes.volume.screen';
  var screenVolume = 1;
  var screenMuted = false;
  try {
    var sv = parseFloat(localStorage.getItem(SCREEN_VOLUME_KEY));
    if (!isNaN(sv) && sv >= 0 && sv <= 1) screenVolume = sv;
  } catch (e) {}

  var screenAudioCtl = document.getElementById('screen-audio-ctl');
  var screenVolRange = document.getElementById('screen-volume');
  var screenMuteBtn = document.getElementById('screen-mute-btn');
  var screenVolVal = document.getElementById('screen-volume-val');

  function applyScreenVolume() {
    // Our own preview always stays silent - we are already hearing the
    // real tab out of our own speakers.
    if (localScreenStream) {
      try { screenVideo.muted = true; } catch (e) {}
      return;
    }
    try {
      screenVideo.muted = screenMuted;
      screenVideo.volume = screenVolume;
    } catch (e) {}
  }

  function paintScreenVolume() {
    screenVolRange.value = Math.round(screenVolume * 100);
    screenVolVal.textContent = screenMuted ? 'Muted' : (Math.round(screenVolume * 100) + '%');
    screenMuteBtn.classList.toggle('is-muted', screenMuted);
    screenMuteBtn.innerHTML = screenMuted ? ICONS.micOffSmall : ICONS.micSmall;
    screenMuteBtn.title = screenMuted ? 'Unmute shared audio' : 'Mute shared audio';
  }

  // Only meaningful when the PEER is sharing and their share carries audio.
  function refreshScreenVolumeUI() {
    var show = !!(remoteScreenStreamId && peerScreenHasAudio && !localScreenStream);
    screenAudioCtl.hidden = !show;
    if (show) { applyScreenVolume(); paintScreenVolume(); }
  }

  screenVolRange.addEventListener('input', function () {
    screenVolume = Math.max(0, Math.min(1, parseInt(screenVolRange.value, 10) / 100));
    if (screenVolume > 0) screenMuted = false;
    try { localStorage.setItem(SCREEN_VOLUME_KEY, String(screenVolume)); } catch (e) {}
    applyScreenVolume();
    paintScreenVolume();
  });
  screenMuteBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    screenMuted = !screenMuted;
    applyScreenVolume();
    paintScreenVolume();
  });
  // Keep a drag on the slider from also pinning/unpinning or dragging a tile.
  screenAudioCtl.addEventListener('pointerdown', function (e) { e.stopPropagation(); });

  // Touch: tapping the screen tile pins the control, tapping elsewhere hides it.
  tileScreen.addEventListener('click', function (e) {
    if (!noHoverNow()) return;
    if (screenAudioCtl.hidden) return;
    if (screenAudioCtl.contains(e.target)) return;
    screenAudioCtl.classList.toggle('is-pinned');
  });
  document.addEventListener('pointerdown', function (e) {
    if (!noHoverNow() || screenAudioCtl.hidden) return;
    if (!tileScreen.contains(e.target)) screenAudioCtl.classList.remove('is-pinned');
  }, true);

  paintScreenVolume();

  // ============================================================
  // D. Auto-hiding control bar
  // ============================================================
  var BAR_IDLE_MS = 3000;
  var barTimer = 0;
  var revealZone = document.getElementById('bar-reveal-zone');

  function barShouldStayVisible() {
    // Not during setup - you need the controls to start a call at all.
    if (callState !== 'in-call') return true;
    // Anything the user has deliberately opened.
    if (!settingsPanel.hidden) return true;
    if (!chatPanel.hidden) return true;
    if (volumePopover) return true;
    if (!screenAudioCtl.hidden && screenAudioCtl.classList.contains('is-pinned')) return true;
    if (hangupArmed) return true;
    // Keyboard focus inside the bar: hiding it would strand a keyboard user.
    if (controlsBar.contains(document.activeElement)) return true;
    // Pointer resting on the bar.
    if (barPointerInside) return true;
    // The lock overlay owns the screen; leave the bar alone underneath it.
    if (isLocked) return true;
    return false;
  }

  // The class on the element is the single source of truth. An earlier
  // version mirrored it in a `barHidden` boolean and the two drifted
  // apart, leaving showBar() a no-op while the bar was visibly hidden -
  // the bar could not be brought back at all. Read the DOM instead.
  function isBarHidden() { return callView.classList.contains('dc-bar-hidden'); }

  function showBar(reason) {
    var was = isBarHidden();
    callView.classList.remove('dc-bar-hidden');
    if (was && reason) log('control bar shown (' + reason + ')');
    scheduleBarHide();
  }

  function hideBar() {
    if (isBarHidden()) return;
    if (barShouldStayVisible()) { scheduleBarHide(); return; }
    callView.classList.add('dc-bar-hidden');
    log('control bar hidden after ' + BAR_IDLE_MS + 'ms idle');
  }

  function scheduleBarHide() {
    if (barTimer) { clearTimeout(barTimer); barTimer = 0; }
    if (callState !== 'in-call') return;
    barTimer = setTimeout(function () { barTimer = 0; hideBar(); }, BAR_IDLE_MS);
  }

  var barPointerInside = false;
  controlsBar.addEventListener('pointerenter', function () { barPointerInside = true; showBar('pointer on bar'); });
  controlsBar.addEventListener('pointerleave', function () { barPointerInside = false; scheduleBarHide(); });
  // Focusin/out rather than focus, because these bubble from the buttons.
  controlsBar.addEventListener('focusin', function () { showBar('keyboard focus'); });
  controlsBar.addEventListener('focusout', function () { scheduleBarHide(); });

  // Mouse movement anywhere in the call area brings it back.
  callView.addEventListener('pointermove', function () {
    if (isLocked) return;
    showBar();
  });
  // Touch: any tap on the call area reveals it.
  callView.addEventListener('pointerdown', function () {
    if (isLocked) return;
    showBar('tap');
  }, true);
  // Keyboard users get it back on any key too.
  callView.addEventListener('keydown', function () { if (!isLocked) showBar('key'); });
  // A thin strip along the bottom edge catches "reaching for the bar"
  // while it is fully off-screen and not hit-testable itself.
  if (revealZone) {
    revealZone.addEventListener('pointerenter', function () { showBar('bottom edge'); });
  }

  function enableBarOverlay(on) {
    callView.classList.toggle('dc-bar-overlay', on);
    if (!on) {
      callView.classList.remove('dc-bar-hidden');
      if (barTimer) { clearTimeout(barTimer); barTimer = 0; }
    } else {
      scheduleBarHide();
    }
  }

  // ---------- Signaling ----------
  socket.on('connect', function () {
    log('socket connected id=', socket.id);
    socket.emit('hello', { name: myName });
  });
  socket.on('connect_error', function (err) { log('socket connect_error', err && err.message); });

  socket.on('call-request', function (msg) {
    var fromId = msg && msg.fromId;
    var myId = socket.id;
    log('<- call-request from=', fromId, 'myId=', myId, 'state=', callState);

    if (callState === 'in-call') { log('ignoring call-request, already in-call'); return; }

    if (callState === 'calling') {
      log('GLARE detected. tie-break: myId < fromId ->', (myId && fromId) ? (myId < fromId) : '(missing id)');
      if (myId && fromId && myId < fromId) {
        log('GLARE: I win as caller, ignoring peer request; peer should transition to callee');
        return;
      }
      log('GLARE: I lose, cancelling my caller state and transitioning to callee/ringing');
      role = 'callee';
      applyIdentity(); // refresh incoming card in case peerName just became known
      setCallState('ringing');
      setStatus(peerName + ' is calling', 'connecting');
      return;
    }

    if (callState === 'ringing') { log('ignoring duplicate call-request while already ringing'); return; }

    role = 'callee';
    applyIdentity();
    setCallState('ringing');
    setStatus(peerName + ' is calling', 'connecting');
  });

  // BIRTHDAY: confetti the other person fired at us.
  socket.on('party', function () { party('remotePartyFrom'); });

  socket.on('call-accept', async function () {
    log('<- call-accept received (I am caller, my peer accepted)');
    party('dismissSplash');   // BIRTHDAY: a live call outranks the splash
    if (!localStream) await initMedia();
    await fetchIceConfig();
    log('creating PC as caller');
    pc = createPeerConnection();
    setCallState('in-call');
    setStatus('Connecting...', 'connecting');

    log('SDP: createOffer() begin');
    var offer = await pc.createOffer();
    log('SDP: createOffer() done ->', summarizeSdp(offer));
    log('SDP: setLocalDescription(offer) begin');
    await pc.setLocalDescription(offer);
    log('SDP: setLocalDescription(offer) DONE. signaling=', pc.signalingState);
    log('-> emit signal offer');
    socket.emit('signal', { type: 'offer', sdp: pc.localDescription });
  });

  socket.on('call-decline', function () {
    log('<- call-decline');
    role = 'none';
    setCallState('idle');
    setStatus('Call declined', 'error');
  });

  socket.on('call-end', function (msg) {
    var who = (msg && msg.fromName) || peerName || 'Peer';
    log('<- call-end from', who);
    endCall(false, { name: who, isSelf: false });
  });

  socket.on('peer-left', function (msg) {
    // Prefer the server-supplied name (captured before presence was cleared),
    // fall back to the last known peerName rather than a generic label.
    var who = (msg && msg.fromName) || peerName || 'Peer';
    log('<- peer-left', who);
    var wasConnected = (callState === 'in-call');
    endCall(false, wasConnected ? { name: who, isSelf: false } : null);
    setStatus(who + ' left the call', 'error');
  });
  socket.on('room-full', function () { log('<- room-full'); setStatus('Another session is already connected', 'error'); });

  socket.on('presence', function (msg) {
    var peers = (msg && Array.isArray(msg.peers)) ? msg.peers : [];
    log('<- presence peers=', peers.map(function (p) { return p.name + '(' + (p.isParticipant ? 'P' : 'O') + ')'; }).join(', '));
    refreshPresenceUI(peers);
  });

  socket.on('role-assigned', function (msg) {
    var newRole = (msg && msg.role) || 'participant';
    log('<- role-assigned', newRole);
    myRole = newRole;
    callBtn.disabled = (newRole === 'observer');
    callBtn.title = (newRole === 'observer') ? 'Call slot full - you are observing' : 'Call';
    document.body.classList.toggle('is-observer', newRole === 'observer');
    if (newRole === 'observer') {
      setStatus('Observer mode - call slot full', 'connecting');
    } else if (hasLocalMedia) {
      setStatus('Ready to go!', 'ready');
    }
  });

  socket.on('media-state', function (msg) {
    if (noteCallActivity) noteCallActivity('peer media-state', false);
    var cameraOn = !!(msg && msg.camera);
    tileRemote.classList.toggle('dc-cam-off', !cameraOn);
    // When they rotate to landscape their frame is wide, so cropping it to
    // a portrait tile throws most of it away. Letterboxing that one tile
    // is the honest thing to do, and it is why the peer sends orientation.
    var peerLandscape = (msg && msg.orientation) === 'landscape';
    tileRemote.classList.toggle('dc-peer-landscape', peerLandscape);
    applyPeerOrientation(peerLandscape);
    log('<- media-state peer camera on =', cameraOn, 'orientation =', msg && msg.orientation);
  });

  // The peer's tile follows their device, independently of our own fit
  // setting. Inline, because applyFitMode also writes objectFit inline and
  // a stylesheet rule could never win against it (see style.css header).
  function applyPeerOrientation(peerLandscape) {
    if (peerLandscape) {
      remoteVideo.style.objectFit = 'contain';
    } else {
      var saved = 'cover';
      try { saved = localStorage.getItem(FIT_KEY) || 'cover'; } catch (e) {}
      remoteVideo.style.objectFit = saved;
    }
  }

  socket.on('signal', async function (payload) {
    if (!payload) return;
    if (payload.type === 'offer') {
      log('<- signal OFFER', summarizeSdp(payload.sdp));
      if (!pc) { log('no PC yet on offer, creating one'); await fetchIceConfig(); pc = createPeerConnection(); }

      // Glare: both sides offered at once. Only possible now that either
      // side can start a screen share and renegotiate unprompted.
      var collision = makingOffer || pc.signalingState !== 'stable';
      ignoreOffer = !isPolite() && collision;
      if (ignoreOffer) { log('OFFER ignored (impolite peer, collision)'); return; }
      if (collision) log('OFFER collision, polite peer rolling back');

      log('SDP: setRemoteDescription(offer) begin');
      // Implicit rollback: setRemoteDescription on a non-stable connection
      // rolls the local offer back for us, so no explicit rollback call.
      await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
      log('SDP: setRemoteDescription(offer) DONE. signaling=', pc.signalingState);
      await flushPendingCandidates();
      log('SDP: createAnswer() begin');
      var answer = await pc.createAnswer();
      log('SDP: createAnswer() done ->', summarizeSdp(answer));
      log('SDP: setLocalDescription(answer) begin');
      await pc.setLocalDescription(answer);
      log('SDP: setLocalDescription(answer) DONE. signaling=', pc.signalingState);
      log('-> emit signal answer');
      socket.emit('signal', { type: 'answer', sdp: pc.localDescription });
      canRenegotiate = true;
      setCallState('in-call');
    } else if (payload.type === 'answer') {
      log('<- signal ANSWER', summarizeSdp(payload.sdp));
      if (pc) {
        log('SDP: setRemoteDescription(answer) begin');
        await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
        log('SDP: setRemoteDescription(answer) DONE. signaling=', pc.signalingState);
        await flushPendingCandidates();
        canRenegotiate = true;
      }
    } else if (payload.type === 'candidate') {
      var candidate = new RTCIceCandidate(payload.candidate);
      remoteCandCount++;
      if (pc && pc.remoteDescription) {
        try { await pc.addIceCandidate(candidate); log('<- ICE REMOTE #' + remoteCandCount, 'ADDED'); }
        catch (e) { log('<- ICE REMOTE #' + remoteCandCount, 'addIceCandidate error', e && e.message); }
      } else {
        pendingCandidates.push(candidate);
        log('<- ICE REMOTE #' + remoteCandCount, 'QUEUED, queue=', pendingCandidates.length);
      }
    }
  });

  // ---------- Voice-activity detection ----------
  function ensureVadContext() {
    if (vadCtx) return vadCtx;
    try {
      vadCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (err) { log('VAD AudioContext failed', err && err.message); vadCtx = null; }
    return vadCtx;
  }

  function attachAnalyser(stream) {
    var ctx = ensureVadContext();
    if (!ctx) return null;
    var audioTracks = stream && stream.getAudioTracks ? stream.getAudioTracks() : [];
    if (!audioTracks.length) return null;
    var src = ctx.createMediaStreamSource(stream);
    var analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.3;
    src.connect(analyser); // analyser is a tap - no need to reach destination
    return { source: src, analyser: analyser, buffer: new Uint8Array(analyser.frequencyBinCount) };
  }

  function computeRms(handle) {
    handle.analyser.getByteTimeDomainData(handle.buffer);
    var sum = 0;
    for (var i = 0; i < handle.buffer.length; i++) {
      var v = (handle.buffer[i] - 128) / 128;
      sum += v * v;
    }
    return Math.sqrt(sum / handle.buffer.length);
  }

  function startVoiceActivityDetection(remoteStream) {
    // (Re-)attach local
    if (localStream && !vadLocalAnalyser) {
      var lh = attachAnalyser(localStream);
      if (lh) { vadLocalSource = lh.source; vadLocalAnalyser = lh; }
    }
    // Attach remote
    if (remoteStream && !vadRemoteAnalyser) {
      var rh = attachAnalyser(remoteStream);
      if (rh) { vadRemoteSource = rh.source; vadRemoteAnalyser = rh; }
    }
    if (vadRafId) return;
    log('VAD started');
    var tick = function () {
      var now = Date.now();
      if (vadLocalAnalyser) {
        var lRms = computeRms(vadLocalAnalyser);
        if (lRms > VAD_THRESHOLD_RMS) localSpeakingUntil = now + VAD_HANG_MS;
        tileLocal.classList.toggle('dc-speaking', now < localSpeakingUntil);
      }
      if (vadRemoteAnalyser) {
        var rRms = computeRms(vadRemoteAnalyser);
        if (rRms > VAD_THRESHOLD_RMS) remoteSpeakingUntil = now + VAD_HANG_MS;
        tileRemote.classList.toggle('dc-speaking', now < remoteSpeakingUntil);
      }
      vadRafId = requestAnimationFrame(tick);
    };
    vadRafId = requestAnimationFrame(tick);
  }

  function stopVoiceActivityDetection() {
    if (vadRafId) { cancelAnimationFrame(vadRafId); vadRafId = 0; }
    tileLocal.classList.remove('dc-speaking');
    tileRemote.classList.remove('dc-speaking');
    try { if (vadLocalSource) vadLocalSource.disconnect(); } catch (e) {}
    try { if (vadRemoteSource) vadRemoteSource.disconnect(); } catch (e) {}
    vadLocalSource = null; vadRemoteSource = null;
    vadLocalAnalyser = null; vadRemoteAnalyser = null;
    if (vadCtx) { try { vadCtx.close(); } catch (e) {} vadCtx = null; }
    localSpeakingUntil = 0; remoteSpeakingUntil = 0;
    log('VAD stopped');
  }

  // ---------- Focus mode (expand tile, others become PiP) ----------
  // Generalised from the original two-tile version: with a screen share now
  // getting its own tile there can be three, so focus is expressed as a
  // class on each tile rather than as ID-specific stage rules.
  var TILES = [
    { mode: 'local',  el: tileLocal,  expand: expandLocalBtn,  shrink: shrinkLocalBtn },
    { mode: 'remote', el: tileRemote, expand: expandRemoteBtn, shrink: shrinkRemoteBtn },
    { mode: 'screen', el: tileScreen, expand: expandScreenBtn, shrink: shrinkScreenBtn }
  ];

  function setFocus(mode) {
    focusMode = mode;
    // Clear any dragged PiP offset so the new small tile starts at its
    // CSS-anchored corner instead of inheriting the previous tile's position.
    resetPipPosition();
    var focused = (mode !== 'none');
    stageEl.classList.toggle('dc-has-focus', focused);
    // Kept for the few existing rules that still key off these.
    stageEl.classList.toggle('dc-focus-local', mode === 'local');
    stageEl.classList.toggle('dc-focus-remote', mode === 'remote');
    stageEl.classList.toggle('dc-focus-screen', mode === 'screen');
    TILES.forEach(function (t) {
      var isFocused = focused && t.mode === mode;
      t.el.classList.toggle('dc-focused', isFocused);
      t.el.classList.toggle('dc-pip', focused && !isFocused);
      t.expand.hidden = isFocused;
      t.shrink.hidden = !isFocused;
    });
    log('focus mode ->', mode, 'stageClass=', stageEl.className);
  }
  function wireFocusBtn(btn, mode, label) {
    var handler = function (e) {
      log('BUTTON CLICK', label, 'currentMode=', focusMode, 'newMode=', mode, 'target=', e.target && e.target.id);
      e.preventDefault();
      e.stopPropagation();
      // Expand / shrink go through the pin system now so clicking them
      // sets a MANUAL pin (which then wins over any later auto-pin from a
      // share arriving), and so the pin button icons update to match.
      pinTile(mode, mode === 'none' ? 'none' : 'manual');
    };
    // Register both click and touchend for maximum reliability across
    // devices, particularly iOS Safari where ghost taps can suppress click.
    btn.addEventListener('click', handler);
    btn.addEventListener('touchend', function (e) {
      // Prevent the synthetic click that would follow on some browsers,
      // avoiding double-fire, while still handling the tap.
      e.preventDefault();
      handler(e);
    }, { passive: false });
  }
  wireFocusBtn(expandLocalBtn, 'local', 'expand-local');
  wireFocusBtn(expandRemoteBtn, 'remote', 'expand-remote');
  wireFocusBtn(expandScreenBtn, 'screen', 'expand-screen');
  wireFocusBtn(shrinkLocalBtn, 'none', 'shrink-local');
  wireFocusBtn(shrinkRemoteBtn, 'none', 'shrink-remote');
  wireFocusBtn(shrinkScreenBtn, 'none', 'shrink-screen');

  // ---------- Pin ANY tile (feature C) ----------
  // Pin is a layer on top of the earlier "focus" machinery: pinned tile ==
  // focused tile. The difference is intent: who set it?
  //   - 'manual'   - the user clicked pin on a tile
  //   - 'auto'     - a share arrived and no one had manually pinned
  //   - 'none'     - nothing is pinned
  // Manual pin WINS over auto: if you pinned your own camera and then Hala
  // starts sharing her screen, your pin stays. When the share ends, auto
  // pins are released; manual pins stay until the user unpins them or
  // their tile disappears.
  var pinMode = 'none';            // same values as focusMode + 'none'
  var pinSource = 'none';          // 'manual' | 'auto' | 'none'

  function pinTile(mode, source) {
    // Guard: can't pin a tile that has no media. Falls through to unpin.
    var validTiles = { local: hasLocalMedia, remote: hasRemoteMedia, screen: hasScreenMedia };
    if (mode !== 'none' && !validTiles[mode]) mode = 'none';
    pinMode = mode;
    pinSource = (mode === 'none') ? 'none' : (source || 'manual');
    setFocus(mode);                // reuses the existing CSS state machine
    paintPinButtons();
    // When something gets pinned, every OTHER visible tile becomes a floating
    // secondary; when nothing is pinned, all layout is grid-based.
    applyFloatingLayout();
    log('pin ->', pinMode, 'source=', pinSource);
  }

  function paintPinButtons() {
    document.querySelectorAll('.dc-tile-pin').forEach(function (btn) {
      var which = btn.getAttribute('data-pin');
      var isPinned = (pinMode === which);
      btn.classList.toggle('is-pinned', isPinned);
      btn.innerHTML = isPinned ? ICONS.unpin : ICONS.pin;
      btn.title = isPinned ? 'Unpin' : 'Pin';
      btn.setAttribute('aria-label', isPinned ? 'Unpin this tile' : 'Pin this tile');
      btn.setAttribute('aria-pressed', String(isPinned));
    });
  }

  function wirePinBtn(btn) {
    var handler = function (e) {
      e.preventDefault();
      e.stopPropagation();
      var which = btn.getAttribute('data-pin');
      if (pinMode === which) {
        pinTile('none', 'none');
      } else {
        pinTile(which, 'manual');
      }
    };
    btn.addEventListener('click', handler);
    btn.addEventListener('touchend', function (e) { e.preventDefault(); handler(e); }, { passive: false });
  }
  document.querySelectorAll('.dc-tile-pin').forEach(wirePinBtn);
  paintPinButtons();

  // Hook what used to be `setFocus('screen')` on share start etc. We do
  // NOT change setFocus itself - share-screen callers still invoke it -
  // but we also set pinSource so autoPin is tracked. The share handlers at
  // the bottom of the file set pinSource='auto' when they call setFocus.
  function autoPinScreenIfFree() {
    if (pinSource === 'manual') { log('autoPin: manual pin wins, skipping'); return; }
    pinTile('screen', 'auto');
  }
  function releaseAutoPin(reason) {
    if (pinSource === 'auto') pinTile('none', 'none');
    else log('releaseAutoPin: no-op, source=', pinSource, 'reason=', reason);
  }
  // When a pinned tile disappears (left the call, closed share), unpin.
  (function hookRefreshStageForPin() {
    var _rs = refreshStage;
    refreshStage = function () {
      _rs();
      var map = { local: hasLocalMedia, remote: hasRemoteMedia, screen: hasScreenMedia };
      if (pinMode !== 'none' && !map[pinMode]) {
        log('pinned tile disappeared, unpinning (' + pinMode + ')');
        pinTile('none', 'none');
      }
    };
  })();

  // ---------- Free drag + resize for floating secondary tiles (feature D) -----
  //
  // One shared pointer pipeline: same `pipDrag` machine used earlier for the
  // simple drag-only PiP, but extended with resize edges. Pointer events,
  // single capture, RAF-throttled writes. Layout is persisted as fractions
  // of the stage so a reload or window resize still lands the tile roughly
  // where the user left it. Touch-action: none is scoped to the resize
  // handles and the whole tile only while a drag is active.
  //
  // Minimum 96px per side; maximum is the stage; any aspect allowed. The
  // pointerdown handler returns early if the press lands on any of the tile
  // controls (pin, flip, fullscreen, expand, shrink).
  var LAYOUT_KEY = 'notes.view.tilelayout';
  var tileLayout = {};             // { local:{x,y,w,h}, remote:{...}, screen:{...} } as fractions
  try {
    var raw = localStorage.getItem(LAYOUT_KEY);
    if (raw) tileLayout = JSON.parse(raw) || {};
  } catch (e) { tileLayout = {}; }

  function tileIdOf(el) {
    if (el === tileLocal) return 'local';
    if (el === tileRemote) return 'remote';
    if (el === tileScreen) return 'screen';
    return null;
  }
  function saveLayout() {
    try { localStorage.setItem(LAYOUT_KEY, JSON.stringify(tileLayout)); } catch (e) {}
  }
  function clearLayout() {
    tileLayout = {};
    saveLayout();
    [tileLocal, tileRemote, tileScreen].forEach(function (el) {
      el.style.left = el.style.top = el.style.width = el.style.height = '';
    });
  }

  function clampTileRect(w, h, x, y) {
    var sw = stageEl.clientWidth;
    var sh = stageEl.clientHeight;
    w = Math.max(96, Math.min(w, sw));
    h = Math.max(96, Math.min(h, sh));
    x = Math.max(0, Math.min(x, sw - w));
    y = Math.max(0, Math.min(y, sh - h));
    return { x: x, y: y, w: w, h: h };
  }
  function applyTileRect(el, rect) {
    el.style.left   = rect.x + 'px';
    el.style.top    = rect.y + 'px';
    el.style.width  = rect.w + 'px';
    el.style.height = rect.h + 'px';
    el.style.right  = 'auto';
    el.style.bottom = 'auto';
    var id = tileIdOf(el);
    if (id) {
      var sw = stageEl.clientWidth, sh = stageEl.clientHeight;
      tileLayout[id] = { x: rect.x / sw, y: rect.y / sh, w: rect.w / sw, h: rect.h / sh };
      saveLayout();
    }
  }

  function applyFloatingLayout() {
    // Set the .dc-floating class on every secondary tile. Only visible
    // secondary tiles get sized/positioned. When nothing is pinned, strip
    // the class and the inline sizes so the grid layout takes over.
    [tileLocal, tileRemote, tileScreen].forEach(function (el) {
      if (el.hidden) { el.classList.remove('dc-floating', 'is-front'); return; }
      var id = tileIdOf(el);
      var isPinned = (pinMode === id);
      var isSecondary = (pinMode !== 'none') && !isPinned;
      el.classList.toggle('dc-floating', isSecondary);
      if (!isSecondary) {
        el.classList.remove('is-front');
        el.style.left = el.style.top = el.style.width = el.style.height = '';
        return;
      }
      // Restore saved fractions if any; otherwise seed in the bottom-right.
      var sw = stageEl.clientWidth, sh = stageEl.clientHeight;
      var saved = tileLayout[id];
      var w, h, x, y;
      if (saved && saved.w > 0 && saved.h > 0) {
        w = saved.w * sw; h = saved.h * sh;
        x = saved.x * sw; y = saved.y * sh;
      } else {
        w = 220; h = 140;
        // Stack: first secondary bottom-right, later ones to its left.
        var othersInFront = [tileLocal, tileRemote, tileScreen]
          .filter(function (t) { return !t.hidden && t !== el && t.classList.contains('dc-floating'); })
          .length;
        x = sw - w - 12 - (othersInFront * (w + 12));
        y = sh - h - 12;
      }
      applyTileRect(el, clampTileRect(w, h, x, y));
    });
  }

  // Bring a tile to the front when touched. z-index tweak only.
  function bringTileToFront(el) {
    [tileLocal, tileRemote, tileScreen].forEach(function (t) { t.classList.remove('is-front'); });
    el.classList.add('is-front');
  }

  var drag = {
    active: false, id: null, kind: null,     // kind: 'move' | 'resize-br' | 'resize-e' | 'resize-s'
    el: null,
    startX: 0, startY: 0,
    origX: 0, origY: 0, origW: 0, origH: 0,
    raf: 0, pendingRect: null
  };

  function onStagePointerDown(e) {
    // Only button 0 and only primary pointer.
    if (e.button !== undefined && e.button !== 0) return;
    // Which floating tile (if any) does the press land on?
    var el = null;
    var tiles = [tileLocal, tileRemote, tileScreen];
    for (var i = 0; i < tiles.length; i++) {
      if (tiles[i].classList.contains('dc-floating') && tiles[i].contains(e.target)) { el = tiles[i]; break; }
    }
    if (!el) return;
    // The resize handles, tile buttons, and the share-audio control get a
    // free pass - a drag/resize must never swallow their click.
    if (e.target.closest && e.target.closest('.dc-tile-btn, .dc-screen-audio')) return;

    var handle = e.target.closest ? e.target.closest('.dc-tile-resize') : null;
    drag.kind = handle ? ('resize-' + handle.getAttribute('data-resize')) : 'move';
    drag.el = el;
    drag.active = true;
    drag.id = e.pointerId;
    drag.startX = e.clientX; drag.startY = e.clientY;
    drag.origX = el.offsetLeft; drag.origY = el.offsetTop;
    drag.origW = el.offsetWidth; drag.origH = el.offsetHeight;
    bringTileToFront(el);
    el.classList.add('dc-pip-dragging');
    try { el.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  }

  function schedulePendingWrite() {
    if (drag.raf) return;
    drag.raf = requestAnimationFrame(function () {
      drag.raf = 0;
      if (!drag.active || !drag.pendingRect || !drag.el) return;
      applyTileRect(drag.el, drag.pendingRect);
      drag.pendingRect = null;
    });
  }

  function onStagePointerMove(e) {
    if (!drag.active || e.pointerId !== drag.id || !drag.el) return;
    e.preventDefault();
    var dx = e.clientX - drag.startX;
    var dy = e.clientY - drag.startY;
    var w = drag.origW, h = drag.origH, x = drag.origX, y = drag.origY;
    if (drag.kind === 'move') {
      x = drag.origX + dx;
      y = drag.origY + dy;
    } else if (drag.kind === 'resize-br') {
      w = drag.origW + dx;
      h = drag.origH + dy;
    } else if (drag.kind === 'resize-e') {
      w = drag.origW + dx;
    } else if (drag.kind === 'resize-s') {
      h = drag.origH + dy;
    }
    drag.pendingRect = clampTileRect(w, h, x, y);
    schedulePendingWrite();
  }

  function onStagePointerUp(e) {
    if (!drag.active || e.pointerId !== drag.id) return;
    if (drag.el) {
      drag.el.classList.remove('dc-pip-dragging');
      try { drag.el.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    drag.active = false;
    drag.id = null;
    drag.kind = null;
    drag.el = null;
    if (drag.raf) { cancelAnimationFrame(drag.raf); drag.raf = 0; }
  }

  stageEl.addEventListener('pointerdown', onStagePointerDown);
  stageEl.addEventListener('pointermove', onStagePointerMove, { passive: false });
  stageEl.addEventListener('pointerup', onStagePointerUp);
  stageEl.addEventListener('pointercancel', onStagePointerUp);

  // Re-clamp on stage resize / orientation flip so a tile the user dragged
  // yesterday does not sit off-screen today.
  function reclampAllFloats() {
    [tileLocal, tileRemote, tileScreen].forEach(function (el) {
      if (!el.classList.contains('dc-floating')) return;
      var r = clampTileRect(el.offsetWidth || 200, el.offsetHeight || 140, el.offsetLeft, el.offsetTop);
      applyTileRect(el, r);
    });
  }
  window.addEventListener('resize', reclampAllFloats);
  window.addEventListener('orientationchange', function () { setTimeout(reclampAllFloats, 250); });
  if (screen.orientation && screen.orientation.addEventListener) {
    screen.orientation.addEventListener('change', function () { setTimeout(reclampAllFloats, 250); });
  }

  // Reset-layout button clears saved positions AND unpins. Re-renders.
  if (resetLayoutBtn) resetLayoutBtn.addEventListener('click', function () {
    clearLayout();
    pinTile('none', 'none');
    settingsPanel.hidden = true;
    showTileToast('Layout reset');
  });

  // ---------- Fullscreen (feature E) ----------
  // Re-targeted: fullscreens the STAGE container, not a bare tile. This lets
  // the pinned tile fill the screen while the other tiles stay reachable as
  // floating cards (feature D re-used), and the auto-hiding control bar
  // keeps working because it's inside the stage's parent. On iOS Safari,
  // where elements can't be fullscreened, a CSS "pseudo-fullscreen" class
  // kicks in and gives the same visual result via position:fixed.
  var FS_SHOW_TILES_KEY = 'notes.view.fs.showTiles';
  var fsShowOthers = false;
  try { fsShowOthers = localStorage.getItem(FS_SHOW_TILES_KEY) === '1'; } catch (e) {}
  var pseudoFsActive = false;

  // Show-other-tiles toggle button, lives inside the stage so it moves with
  // real fullscreen too. Added only once.
  var showTilesBtn = document.createElement('button');
  showTilesBtn.type = 'button';
  showTilesBtn.className = 'dc-fs-show-tiles-btn';
  showTilesBtn.title = 'Show other tiles';
  showTilesBtn.setAttribute('aria-label', 'Show other tiles');
  paintShowTilesBtn();
  showTilesBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    fsShowOthers = !fsShowOthers;
    try { localStorage.setItem(FS_SHOW_TILES_KEY, fsShowOthers ? '1' : '0'); } catch (err) {}
    applyFsOthers();
    paintShowTilesBtn();
  });
  stageEl.appendChild(showTilesBtn);

  function paintShowTilesBtn() {
    showTilesBtn.innerHTML = (fsShowOthers ? ICONS.eye : ICONS.eyeOff) +
                             '<span>' + (fsShowOthers ? 'Hide other tiles' : 'Show other tiles') + '</span>';
    showTilesBtn.title = fsShowOthers ? 'Hide other tiles' : 'Show other tiles';
    showTilesBtn.setAttribute('aria-label', showTilesBtn.title);
    showTilesBtn.setAttribute('aria-pressed', String(fsShowOthers));
  }
  function applyFsOthers() {
    stageEl.classList.toggle('dc-fs-hide-others', !fsShowOthers);
  }
  function isStageFullscreen() {
    return !!(fsElementRaw() === stageEl || pseudoFsActive);
  }
  function fsElementRaw() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function supportsRealFs() {
    return typeof stageEl.requestFullscreen === 'function' ||
           typeof stageEl.webkitRequestFullscreen === 'function';
  }

  async function toggleFullscreen(tileOrNull) {
    // Called with the tile that owns the button, but the stage is always
    // what we fullscreen - the pinned tile already fills the stage, so
    // fullscreening the STAGE gives the same visual with the extra
    // "other tiles" affordance.
    // If the caller clicked a specific tile's button, pin that tile first
    // so entering fullscreen actually shows what they asked for.
    if (tileOrNull && !isStageFullscreen()) {
      var id = tileIdOf(tileOrNull);
      if (id && pinMode !== id) pinTile(id, 'manual');
    }
    if (isStageFullscreen()) {
      await exitFullscreen();
      return;
    }
    if (supportsRealFs()) {
      try {
        if (stageEl.requestFullscreen) await stageEl.requestFullscreen({ navigationUI: 'hide' });
        else stageEl.webkitRequestFullscreen();
      } catch (err) {
        log('requestFullscreen failed:', err && err.name, err && err.message);
        // Root cause the user noted: previous fullscreen attempts hit iOS Safari
        // and permission dialogs; fall through to the pseudo-fullscreen path
        // rather than swallowing the error silently.
        enterPseudoFullscreen();
      }
    } else {
      enterPseudoFullscreen();
    }
    if (screen.orientation && screen.orientation.lock) {
      try { await screen.orientation.lock('landscape'); }
      catch (e) { log('fs orientation lock refused:', e && e.name); }
    }
  }

  function enterPseudoFullscreen() {
    if (pseudoFsActive) return;
    pseudoFsActive = true;
    stageEl.classList.add('dc-fs-pseudo', 'dc-fs-stage');
    document.body.classList.add('is-fullscreen');
    applyFsOthers();
    reclampAllFloats();
    syncFsIcons();
    log('pseudo-fullscreen on');
  }
  function exitPseudoFullscreen() {
    if (!pseudoFsActive) return;
    pseudoFsActive = false;
    stageEl.classList.remove('dc-fs-pseudo', 'dc-fs-stage');
    document.body.classList.remove('is-fullscreen');
    reclampAllFloats();
    syncFsIcons();
    log('pseudo-fullscreen off');
  }
  async function exitFullscreen() {
    if (pseudoFsActive) { exitPseudoFullscreen(); return; }
    try {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    } catch (e) { log('exitFullscreen failed', e && e.message); }
  }

  function syncFsIcons() {
    var on = isStageFullscreen();
    [fsLocalBtn, fsRemoteBtn, fsScreenBtn].forEach(function (b) {
      if (!b) return;
      b.innerHTML = on ? ICONS.exitFullscreen : ICONS.fullscreen;
      b.title = on ? 'Exit fullscreen' : 'Fullscreen';
    });
    stageEl.classList.toggle('dc-fs-stage', on);
    if (on) applyFsOthers();
    document.body.classList.toggle('is-fullscreen', on);
  }

  function wireFsBtn(btn, tile) {
    var handler = function (e) {
      e.preventDefault();
      e.stopPropagation();
      toggleFullscreen(tile);
    };
    btn.addEventListener('click', handler);
    btn.addEventListener('touchend', function (e) { e.preventDefault(); handler(e); }, { passive: false });
  }
  wireFsBtn(fsLocalBtn, tileLocal);
  wireFsBtn(fsRemoteBtn, tileRemote);
  wireFsBtn(fsScreenBtn, tileScreen);

  function onFullscreenChange() {
    var el = fsElementRaw();
    // If the user hits Esc while in pseudo-fullscreen, that key goes to the
    // page (real fullscreen is not active), so we need our own Esc handler
    // for that case - installed below.
    if (!el && !pseudoFsActive) {
      // Real fullscreen left.
      if (screen.orientation && screen.orientation.unlock) {
        try { screen.orientation.unlock(); } catch (e) {}
      }
    }
    syncFsIcons();
    reclampAllFloats();
    log('fullscreen ->', el ? el.id : (pseudoFsActive ? 'pseudo' : 'none'));
  }
  document.addEventListener('fullscreenchange', onFullscreenChange);
  document.addEventListener('webkitfullscreenchange', onFullscreenChange);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && pseudoFsActive) exitPseudoFullscreen();
  });

  // Keep auto-hide behavior: a secondary interaction while fullscreen should
  // keep the control bar reachable - the existing bar-reveal-zone logic
  // still runs because it's in the same stacking context.

  // ---------- Floating mini call window (Zoom-style) ----------
  //
  // Primary path: Document Picture-in-Picture (window.documentPictureInPicture),
  // an always-on-top OS window that can hold arbitrary DOM, so it can show
  // BOTH tiles, display names, a voice-activity ring on the speaker, and a
  // compact mute / camera / hang-up bar wired to the main page's own
  // handlers. Chromium 116+ only.
  //
  // Fallback: the older video-element Picture-in-Picture - requestPictureInPicture
  // on Chrome/Edge/Opera, webkitSetPresentationMode on Safari/iOS. Only Hala's
  // remote <video> goes into system PiP; the OS draws its own controls there.
  //
  // Nothing in the floating window ever mentions the real app name or the
  // birthday mode: the document title is "Notes" and only Discord-ish
  // colours are copied across. The user's cover and decoy screens are
  // untouched.
  var dpip = window.documentPictureInPicture || null;
  var dpipWindow = null;
  var dpipDoc = null;
  var pipParts = null;          // { mainTile, mainVideo, mainLabel, mainAvatar, selfTile, selfVideo, selfLabel, selfAvatar, pipMute, pipCam, pipEnd }
  var videoPipEl = null;        // the <video> currently in system PiP (fallback)
  var pipSyncRaf = 0;
  var PIP_KEY = 'notes.view.autopip';
  var autoPipEnabled = true;
  try { autoPipEnabled = localStorage.getItem(PIP_KEY) !== '0'; } catch (e) {}

  function dpipSupported() {
    return !!(dpip && typeof dpip.requestWindow === 'function');
  }

  function videoPipSupported() {
    // Chrome/Edge/Opera: document.pictureInPictureEnabled. iOS Safari:
    // webkitSetPresentationMode on a <video> element. Firefox has the API
    // too but only for the user menu (requestPictureInPicture is also there).
    if (document.pictureInPictureEnabled === true) return true;
    if (remoteVideo && typeof remoteVideo.webkitSetPresentationMode === 'function') return true;
    return false;
  }

  function pipAnySupported() { return dpipSupported() || videoPipSupported(); }

  function pipIsOpen() {
    if (dpipWindow) return true;
    if (document.pictureInPictureElement) return true;
    if (videoPipEl && videoPipEl.webkitPresentationMode === 'picture-in-picture') return true;
    return false;
  }

  // Cover and decoy screens are explicitly out of scope.
  // Also: never float while locked (defeats the lock's purpose), and not
  // from any non-"in-call" state (ringing, idle, dialling).
  function canOpenPip() {
    return callState === 'in-call' && !isLocked && !pipIsOpen();
  }

  async function openFloatingWindow(reason) {
    if (!canOpenPip()) return;
    log('float open reason=', reason || 'unknown');
    if (dpipSupported()) { await openDpipWindow(); return; }
    if (videoPipSupported()) { await openVideoPip(); return; }
  }

  function closeFloatingWindow(reason) {
    var closed = false;
    if (dpipWindow) {
      try { dpipWindow.close(); } catch (e) {}
      dpipWindow = null; dpipDoc = null; pipParts = null;
      closed = true;
    }
    if (videoPipEl) {
      try { if (document.exitPictureInPicture) document.exitPictureInPicture(); } catch (e) {}
      try {
        if (videoPipEl.webkitSetPresentationMode) videoPipEl.webkitSetPresentationMode('inline');
      } catch (e) {}
      videoPipEl = null;
      closed = true;
    }
    if (pipSyncRaf) { cancelAnimationFrame(pipSyncRaf); pipSyncRaf = 0; }
    if (closed) log('float closed reason=', reason || 'unknown');
    refreshPopOutBtn();
  }

  async function openDpipWindow() {
    try {
      // Width/height are hints: the browser clamps them to sensible bounds.
      dpipWindow = await dpip.requestWindow({ width: 360, height: 300 });
    } catch (err) {
      // Needs a recent user gesture OR an "enterpictureinpicture" media
      // session grant; a plain visibilitychange does not always count,
      // so this is expected to fail sometimes and must stay quiet.
      log('document PiP refused:', err && err.name, err && err.message);
      dpipWindow = null;
      return;
    }

    dpipDoc = dpipWindow.document;
    dpipDoc.title = 'Notes';   // spec: no brand text

    var style = dpipDoc.createElement('style');
    // Discord-inspired dark palette, scoped to this window.
    style.textContent =
      'html,body{margin:0;height:100%;background:#1e1f22;font-family:' +
      "'gg sans','Noto Sans',system-ui,sans-serif;color:#dbdee1;overflow:hidden;}" +
      '.w{position:relative;display:flex;flex-direction:column;height:100%;' +
      'padding:6px;gap:6px;box-sizing:border-box;}' +
      '.tile{position:relative;background:#000;border-radius:10px;overflow:hidden;' +
      'outline:2px solid transparent;transition:outline-color 160ms ease-out;}' +
      '.tile.main{flex:1 1 0;min-height:0;}' +
      '.tile.self{position:absolute;right:12px;top:12px;width:96px;height:72px;z-index:2;' +
      'border:1px solid rgba(255,255,255,.14);box-shadow:0 4px 16px rgba(0,0,0,.45);}' +
      '.tile video{width:100%;height:100%;object-fit:cover;display:block;background:#000;}' +
      '.tile.self video{transform:scaleX(-1);}' +
      '.tile .av{position:absolute;inset:0;display:none;align-items:center;' +
      'justify-content:center;font-weight:700;color:#fff;font-size:34px;' +
      'text-transform:uppercase;letter-spacing:0;}' +
      '.tile.self .av{font-size:18px;}' +
      '.tile.cam-off .av{display:flex;}' +
      '.tile.cam-off video{opacity:0;}' +
      '.tile.speaking{outline-color:#23a559;}' +
      '.tile .lbl{position:absolute;left:6px;bottom:6px;font-size:11px;color:#fff;' +
      'background:rgba(0,0,0,.55);padding:2px 6px;border-radius:4px;max-width:70%;' +
      'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
      '.tile.self .lbl{font-size:10px;padding:1px 4px;}' +
      '.bar{display:flex;align-items:center;justify-content:center;gap:10px;' +
      'padding:8px;background:#232428;border-radius:10px;flex:0 0 auto;}' +
      '.cb{width:40px;height:40px;border-radius:50%;border:0;background:#3f4147;' +
      'color:#dbdee1;display:flex;align-items:center;justify-content:center;' +
      'cursor:pointer;padding:0;transition:background 120ms;}' +
      '.cb:hover{background:#4a4d55;}' +
      '.cb.off{background:#f23f43;color:#fff;}' +
      '.cb.danger{background:#f23f43;color:#fff;}' +
      '.cb.danger:hover{background:#d9353a;}' +
      '.cb svg{width:18px;height:18px;}';
    dpipDoc.head.appendChild(style);

    var root = dpipDoc.createElement('div');
    root.className = 'w';

    function buildTile(klass) {
      var t = dpipDoc.createElement('div');
      t.className = 'tile ' + klass;
      var v = dpipDoc.createElement('video');
      v.autoplay = true; v.playsInline = true; v.muted = true;  // audio stays on main page
      var av = dpipDoc.createElement('div'); av.className = 'av';
      var lbl = dpipDoc.createElement('div'); lbl.className = 'lbl';
      t.appendChild(v); t.appendChild(av); t.appendChild(lbl);
      return { tile: t, video: v, avatar: av, label: lbl };
    }

    var main = buildTile('main');
    var self = buildTile('self');

    // Compact control bar - same functions as the main page by delegating
    // to the real buttons' click handlers, so mic/cam state, armed-hangup
    // and media-state emits all stay single-sourced.
    var bar = dpipDoc.createElement('div');
    bar.className = 'bar';
    function mkCtrl(cls, icon, title, onClick) {
      var b = dpipDoc.createElement('button');
      b.type = 'button';
      b.className = 'cb ' + cls;
      b.innerHTML = icon;
      b.title = title; b.setAttribute('aria-label', title);
      b.addEventListener('click', function (ev) { ev.stopPropagation(); onClick(); });
      return b;
    }
    var pipMute = mkCtrl('mute', ICONS.mic, 'Mute', function () { muteBtn.click(); });
    var pipCam  = mkCtrl('cam',  ICONS.cam, 'Camera off', function () { cameraBtn.click(); });
    var pipEnd  = mkCtrl('end danger', ICONS.hangup, 'Hang up', function () { endBtn.click(); });

    bar.appendChild(pipMute);
    bar.appendChild(pipCam);
    bar.appendChild(pipEnd);

    root.appendChild(main.tile);
    root.appendChild(self.tile);
    root.appendChild(bar);
    dpipDoc.body.appendChild(root);

    // A click anywhere on the main tile (NOT on a control) is "bring me back".
    main.tile.addEventListener('click', function () {
      try { window.focus(); } catch (e) {}
      closeFloatingWindow('user clicked main tile');
    });

    pipParts = {
      mainTile: main.tile, mainVideo: main.video, mainLabel: main.label, mainAvatar: main.avatar,
      selfTile: self.tile, selfVideo: self.video, selfLabel: self.label, selfAvatar: self.avatar,
      pipMute: pipMute, pipCam: pipCam, pipEnd: pipEnd
    };

    dpipWindow.addEventListener('pagehide', function () {
      log('document PiP pagehide');
      dpipWindow = null; dpipDoc = null; pipParts = null;
      if (pipSyncRaf) { cancelAnimationFrame(pipSyncRaf); pipSyncRaf = 0; }
      refreshPopOutBtn();
    });

    syncPipTiles();
    startPipSyncLoop();
    refreshPopOutBtn();
    log('document PiP opened');
  }

  // Keep tiles, labels, avatar fallback, voice-activity ring and the control
  // button icons in sync with the main page. 60fps is overkill but cheap and
  // automatically pauses when the PiP document itself is hidden.
  function syncPipTiles() {
    if (!pipParts || !dpipWindow) return;

    // Main tile source: peer's screen share if they are sharing (and we are
    // not), otherwise peer's camera. When they haven't joined yet there is
    // no stream; in that case the avatar placeholder is shown.
    var peerSharing = !!(remoteScreenStreamId && screenVideo && screenVideo.srcObject && !localScreenStream);
    var mainStream = peerSharing ? screenVideo.srcObject : (remoteVideo ? remoteVideo.srcObject : null);
    var mainIsCamOff;
    if (peerSharing) {
      mainIsCamOff = false;                              // showing screen pixels
    } else {
      mainIsCamOff = !mainStream || tileRemote.classList.contains('dc-cam-off');
    }
    if (pipParts.mainVideo.srcObject !== mainStream) {
      pipParts.mainVideo.srcObject = mainStream;
      try { pipParts.mainVideo.play().catch(function () {}); } catch (e) {}
    }
    pipParts.mainLabel.textContent = peerSharing ? (peerName + "'s screen") : peerName;
    pipParts.mainAvatar.textContent = initialOf(peerName);
    pipParts.mainAvatar.style.background = colorForName(peerName);
    pipParts.mainTile.classList.toggle('cam-off', mainIsCamOff);
    pipParts.mainTile.classList.toggle('speaking', tileRemote.classList.contains('dc-speaking'));

    // Self tile.
    var selfStream = (localVideo && localVideo.srcObject) || null;
    var selfCamOff = !selfStream || tileLocal.classList.contains('dc-cam-off');
    if (pipParts.selfVideo.srcObject !== selfStream) {
      pipParts.selfVideo.srcObject = selfStream;
      try { pipParts.selfVideo.play().catch(function () {}); } catch (e) {}
    }
    pipParts.selfLabel.textContent = myName;
    pipParts.selfAvatar.textContent = initialOf(myName);
    pipParts.selfAvatar.style.background = colorForName(myName);
    pipParts.selfTile.classList.toggle('cam-off', selfCamOff);
    pipParts.selfTile.classList.toggle('speaking', tileLocal.classList.contains('dc-speaking'));

    // Mirror the main buttons' icon and off-state. Reading from the DOM keeps
    // a single source of truth: whatever the main-page click handler did to
    // muteBtn / cameraBtn, the PiP shows.
    var muted = muteBtn.classList.contains('dc-ctrl-off');
    pipParts.pipMute.classList.toggle('off', muted);
    pipParts.pipMute.innerHTML = muted ? ICONS.micOff : ICONS.mic;
    pipParts.pipMute.title = muted ? 'Unmute' : 'Mute';
    var camOff = cameraBtn.classList.contains('dc-ctrl-off');
    pipParts.pipCam.classList.toggle('off', camOff);
    pipParts.pipCam.innerHTML = camOff ? ICONS.camOff : ICONS.cam;
    pipParts.pipCam.title = camOff ? 'Camera on' : 'Camera off';
  }

  function startPipSyncLoop() {
    if (pipSyncRaf) return;
    var tick = function () {
      if (!dpipWindow) { pipSyncRaf = 0; return; }
      syncPipTiles();
      pipSyncRaf = requestAnimationFrame(tick);
    };
    pipSyncRaf = requestAnimationFrame(tick);
  }

  // Video-element PiP fallback: Hala's camera only. The OS draws the
  // controls. Standard spec (requestPictureInPicture) or iOS proprietary
  // (webkitSetPresentationMode).
  async function openVideoPip() {
    if (!remoteVideo || !remoteVideo.srcObject) {
      log('video PiP: no remote stream, nothing to float');
      return;
    }
    try {
      if (typeof remoteVideo.webkitSetPresentationMode === 'function' && !document.pictureInPictureEnabled) {
        remoteVideo.webkitSetPresentationMode('picture-in-picture');
        videoPipEl = remoteVideo;
        remoteVideo.addEventListener('webkitpresentationmodechanged', onWebkitPipChange);
      } else if (document.pictureInPictureEnabled && typeof remoteVideo.requestPictureInPicture === 'function') {
        await remoteVideo.requestPictureInPicture();
        videoPipEl = remoteVideo;
        remoteVideo.addEventListener('leavepictureinpicture', onVideoPipLeave, { once: true });
      }
      refreshPopOutBtn();
      log('video PiP opened on remote');
    } catch (err) {
      log('video PiP refused:', err && err.name, err && err.message);
      videoPipEl = null;
    }
  }
  function onVideoPipLeave() { videoPipEl = null; refreshPopOutBtn(); }
  function onWebkitPipChange() {
    if (videoPipEl && videoPipEl.webkitPresentationMode !== 'picture-in-picture') {
      videoPipEl.removeEventListener('webkitpresentationmodechanged', onWebkitPipChange);
      videoPipEl = null;
      refreshPopOutBtn();
    }
  }

  function refreshPopOutBtn() {
    if (!popOutBtn) return;
    var showable = callState === 'in-call' && !isLocked && pipAnySupported() && !pipIsOpen();
    popOutBtn.hidden = !showable;
  }

  // User-gesture path: always works as long as some form of PiP is available.
  if (popOutBtn) {
    popOutBtn.addEventListener('click', function () {
      openFloatingWindow('popout button');
    });
  }

  // Automatic-open path #1: visibilitychange. Works in Chromium even for
  // document PiP when combined with the autoplay-of-media session; also
  // covers the video-PiP fallback on Chrome Android.
  document.addEventListener('visibilitychange', function () {
    if (!autoPipEnabled) return;
    if (!pipAnySupported()) return;
    if (document.visibilityState === 'hidden') {
      if (canOpenPip()) openFloatingWindow('visibilitychange hidden');
    } else {
      closeFloatingWindow('visibilitychange visible');
    }
  });

  // Automatic-open path #2 is the mediaSession enterpictureinpicture action
  // handler, registered inside setupMediaSession() above - Chrome calls it
  // for its own auto-PiP-for-video-conferencing when the user leaves the tab.

  // Recompute button visibility when the call starts or ends. callState is
  // written by setCallState(); patching that keeps this logic in one place
  // without me having to find every call site.
  var _setCallState = setCallState;
  setCallState = function (s) {
    _setCallState(s);
    if (s !== 'in-call') closeFloatingWindow('call state=' + s);
    refreshPopOutBtn();
  };

  // The toggle is only shown where the feature can actually work, rather
  // than offering a switch that does nothing on Firefox or a phone.
  (function initAutoPip() {
    var row = document.getElementById('autopip-row');
    var toggle = document.getElementById('autopip-toggle');
    if (!row || !toggle) return;
    if (!pipAnySupported()) return;
    row.hidden = false;
    toggle.checked = autoPipEnabled;
    toggle.addEventListener('change', function () {
      autoPipEnabled = toggle.checked;
      try { localStorage.setItem(PIP_KEY, autoPipEnabled ? '1' : '0'); } catch (e) {}
      if (!autoPipEnabled) closeFloatingWindow('user disabled auto float');
      log('auto floating window ->', autoPipEnabled);
    });
  })();

  // Start with the correct Pop-out visibility for whatever state we booted in.
  refreshPopOutBtn();

  // Opt-in test hook: only installed when the page was loaded with
  // window.__NOTES_TEST_HOOKS set to true BEFORE this script ran (e.g. via
  // puppeteer.evaluateOnNewDocument). In production the flag is never set
  // and the hook is never attached, so there is no surface area at all.
  if (typeof window !== 'undefined' && window.__NOTES_TEST_HOOKS === true) {
    window.__NOTES_PIP = {
      dpipSupported: dpipSupported,
      videoPipSupported: videoPipSupported,
      pipAnySupported: pipAnySupported,
      pipIsOpen: pipIsOpen,
      openFloatingWindow: openFloatingWindow,
      closeFloatingWindow: closeFloatingWindow,
      refreshPopOutBtn: refreshPopOutBtn,
      setCallStateForTest: function (s) { setCallState(s); },
      forceLocked: function (v) { isLocked = !!v; refreshPopOutBtn(); },
      state: function () {
        return {
          callState: callState,
          isLocked: isLocked,
          pipIsOpen: pipIsOpen(),
          popOutHidden: popOutBtn ? popOutBtn.hidden : null,
          dpipSupported: dpipSupported(),
          videoPipSupported: videoPipSupported()
        };
      }
    };
  }
  // ---------- end floating mini call window ----------

  // ---------- Ring sounds (ringback + ringtone) ----------
  //
  // One shared AudioContext for the whole room. It is only ever created
  // inside this workspace IIFE, which only loads AFTER the real passphrase
  // check has succeeded - so it is impossible for any ring audio to be
  // heard on the cover / notes page or on any decoy screen. Nothing leaves
  // the room either: no network requests, no external files, no hotlinks.
  //
  // Both patterns are synthesised: ringback is a soft two-sine tone around
  // 440/480 Hz (1.5 s on / 3 s off) and ringtone is a short two-note chime
  // (~1 s on / 2 s off). They are clearly different by design - caller and
  // callee hear different things so each knows whose side they are on.
  //
  // The previous "constant faint beep" bug came from an oscillator left
  // running at a nonzero gain after its cycle ended. The teardown here is
  // paranoid on purpose: stopRing() cancels the loop timer, calls stop()
  // and disconnect() on every known oscillator and gain node, zeros any
  // residual vibration, and suspends the shared context so no node can keep
  // producing audible output. A 45 s hard safety and a pagehide hook stop
  // the ring even if every other code path fails.
  var ringCtx = null;
  var ringMaster = null;
  var ringOscillators = [];        // live oscillators + their per-note gains
  var ringCycleTimer = 0;
  var ringSafetyTimer = 0;
  var activeRing = null;           // 'ringback' | 'ringtone' | null
  var ringEnableArmed = false;     // true once a resume listener is waiting

  var RING_PREF_KEY   = 'notes.ring.pref';
  var RING_VOLUME_KEY = 'notes.ring.volume';
  var ringPref = 'sound';          // 'sound' | 'vibrate' | 'silent'
  var ringVolume = 0.35;           // 0..1, default "low-medium"

  try { ringPref   = localStorage.getItem(RING_PREF_KEY)   || ringPref;   } catch (e) {}
  try {
    var saved = parseFloat(localStorage.getItem(RING_VOLUME_KEY));
    if (!isNaN(saved) && saved >= 0 && saved <= 1) ringVolume = saved;
  } catch (e) {}
  if (ringPref !== 'sound' && ringPref !== 'vibrate' && ringPref !== 'silent') ringPref = 'sound';

  var ringHintEl = document.getElementById('ring-hint');
  var silenceBtn = document.getElementById('silence-btn');
  var ringModeSel = document.getElementById('ring-mode');
  var ringVolumeInput = document.getElementById('ring-volume');
  var ringVolumeRow = document.getElementById('ring-volume-row');

  function syncRingUi() {
    if (ringModeSel) ringModeSel.value = ringPref;
    if (ringVolumeInput) ringVolumeInput.value = Math.round(ringVolume * 100);
    if (ringVolumeRow) ringVolumeRow.hidden = (ringPref !== 'sound');
    applyMasterVolume();
  }
  function applyMasterVolume() {
    if (ringMaster) {
      try { ringMaster.gain.value = ringPref === 'sound' ? ringVolume : 0; } catch (e) {}
    }
  }
  syncRingUi();

  if (ringModeSel) ringModeSel.addEventListener('change', function () {
    ringPref = ringModeSel.value || 'sound';
    try { localStorage.setItem(RING_PREF_KEY, ringPref); } catch (e) {}
    log('ring pref ->', ringPref);
    syncRingUi();
    if (ringPref === 'silent') stopRing('pref set to silent');
  });
  if (ringVolumeInput) ringVolumeInput.addEventListener('input', function () {
    var v = parseInt(ringVolumeInput.value, 10);
    if (isNaN(v)) return;
    ringVolume = Math.max(0, Math.min(1, v / 100));
    try { localStorage.setItem(RING_VOLUME_KEY, String(ringVolume)); } catch (e) {}
    applyMasterVolume();
  });

  if (silenceBtn) silenceBtn.addEventListener('click', function (ev) {
    ev.stopPropagation();
    stopRing('silence button');
  });

  if (ringHintEl) {
    var dismissHint = function () { enableAudio('hint tap'); };
    ringHintEl.addEventListener('click', dismissHint);
    ringHintEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dismissHint(); }
    });
  }

  function showHint() { if (ringHintEl) ringHintEl.hidden = false; }
  function hideHint() { if (ringHintEl) ringHintEl.hidden = true; }

  function ensureCtx() {
    if (ringCtx) return ringCtx;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try { ringCtx = new Ctx(); } catch (e) { log('ring ctx create failed', e && e.message); return null; }
    ringMaster = ringCtx.createGain();
    ringMaster.gain.value = ringPref === 'sound' ? ringVolume : 0;
    ringMaster.connect(ringCtx.destination);
    return ringCtx;
  }

  // enableAudio returns true when the context is RUNNING. If the autoplay
  // policy holds it in "suspended" and we have no gesture to pin to, the
  // hint is shown and future ring calls will no-op until the user taps it.
  function enableAudio(source) {
    var ctx = ensureCtx();
    if (!ctx) return false;
    if (ctx.state === 'running') { hideHint(); return true; }
    try {
      var p = ctx.resume();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          if (ctx.state === 'running') {
            hideHint();
            log('ring ctx resumed from', source);
            if (activeRing === 'ringback') playRingbackCycle();
            else if (activeRing === 'ringtone') playRingtoneCycle();
          }
        }).catch(function (err) {
          log('ring ctx resume rejected from', source, err && err.name);
        });
      }
    } catch (e) {}
    if (ctx.state === 'running') { hideHint(); return true; }
    if (!ringEnableArmed) {
      // Arm a one-shot resume on the very next user gesture. Covers the case
      // where the hint is not visible (we only show it on actual ring start)
      // but the user still needs to tap once post-reload.
      ringEnableArmed = true;
      var onGesture = function () {
        ringEnableArmed = false;
        document.removeEventListener('pointerdown', onGesture, true);
        document.removeEventListener('keydown', onGesture, true);
        enableAudio('gesture');
      };
      document.addEventListener('pointerdown', onGesture, true);
      document.addEventListener('keydown', onGesture, true);
    }
    return false;
  }

  function stopAllOscillators() {
    // Snapshot - onended callbacks may mutate ringOscillators as we walk.
    var list = ringOscillators.slice();
    ringOscillators = [];
    for (var i = 0; i < list.length; i++) {
      var entry = list[i];
      try { entry.osc.stop(); } catch (e) {}
      try { entry.osc.disconnect(); } catch (e) {}
      try { if (entry.gain) entry.gain.disconnect(); } catch (e) {}
    }
  }

  function suspendIfIdle(why) {
    if (activeRing) return;             // still ringing; leave running
    if (!ringCtx) return;
    if (ringCtx.state !== 'running') return;
    try { ringCtx.suspend().catch(function () {}); } catch (e) {}
    log('ring ctx suspended (' + (why || 'idle') + ')');
  }

  function stopRing(reason) {
    var wasActive = activeRing;
    activeRing = null;
    if (ringCycleTimer)  { clearTimeout(ringCycleTimer);  ringCycleTimer = 0; }
    if (ringSafetyTimer) { clearTimeout(ringSafetyTimer); ringSafetyTimer = 0; }
    stopAllOscillators();
    try { if (navigator.vibrate) navigator.vibrate(0); } catch (e) {}
    hideHint();
    if (wasActive) log('ring stop reason=' + (reason || 'unknown') + ' was=' + wasActive);
    suspendIfIdle('after stop');
  }

  function armSafety() {
    if (ringSafetyTimer) clearTimeout(ringSafetyTimer);
    ringSafetyTimer = setTimeout(function () {
      ringSafetyTimer = 0;
      log('ring safety timeout fired after 45s');
      stopRing('45s safety');
    }, 45000);
  }

  // Build one oscillator wrapped in its own gain envelope so start/stop
  // never produce audible clicks. Register in ringOscillators so stopRing
  // can tear them down. The onended callback cleans up on natural end.
  function playTone(freqHz, startAt, duration, peakGain) {
    var ctx = ringCtx;
    var osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freqHz;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, startAt);
    g.gain.linearRampToValueAtTime(peakGain, startAt + 0.03);
    g.gain.setValueAtTime(peakGain, startAt + duration - 0.05);
    g.gain.linearRampToValueAtTime(0, startAt + duration);
    osc.connect(g);
    g.connect(ringMaster);
    var entry = { osc: osc, gain: g };
    ringOscillators.push(entry);
    osc.onended = function () {
      try { osc.disconnect(); } catch (e) {}
      try { g.disconnect(); } catch (e) {}
      var idx = ringOscillators.indexOf(entry);
      if (idx >= 0) ringOscillators.splice(idx, 1);
      // If this was the last oscillator and nothing else is scheduled,
      // suspend. The cycle timers below re-resume when the next pulse fires.
      if (ringOscillators.length === 0 && !ringCycleTimer && !activeRing) {
        suspendIfIdle('all oscillators ended');
      }
    };
    osc.start(startAt);
    osc.stop(startAt + duration);
  }

  // ----- Ringback: soft two-tone pulse, 1.5 s on / 3 s off -----
  function playRingbackCycle() {
    if (activeRing !== 'ringback') return;
    var ctx = ringCtx;
    if (!ctx || ctx.state !== 'running') return;        // waits for enableAudio
    var now = ctx.currentTime;
    var dur = 1.5;
    playTone(440, now, dur, 0.5);
    playTone(480, now, dur, 0.5);
    // Next pulse 4.5 s later (1.5 s tone + 3 s silence).
    ringCycleTimer = setTimeout(function () {
      ringCycleTimer = 0;
      if (activeRing === 'ringback') playRingbackCycle();
    }, 4500);
  }

  // ----- Ringtone: two-note chime G5 -> E5, ~1 s on / 2 s off -----
  function playRingtoneCycle() {
    if (activeRing !== 'ringtone') return;
    var ctx = ringCtx;
    if (!ctx || ctx.state !== 'running') return;
    var now = ctx.currentTime;
    playTone(784, now,        0.45, 0.55);               // G5
    playTone(659, now + 0.45, 0.55, 0.55);               // E5
    // Vibration pattern aligned to the audible chime (phones ignore it on desktop).
    try { if (navigator.vibrate && ringPref !== 'silent') navigator.vibrate([300, 150, 400]); } catch (e) {}
    ringCycleTimer = setTimeout(function () {
      ringCycleTimer = 0;
      if (activeRing === 'ringtone') playRingtoneCycle();
    }, 3000);
  }

  function startRingback() {
    if (ringPref === 'silent') return;
    if (activeRing === 'ringback') return;
    stopRing('switch to ringback');
    activeRing = 'ringback';
    armSafety();
    var ok = enableAudio('startRingback');
    if (ok && ringPref === 'sound') playRingbackCycle();
    else if (!ok && ringPref === 'sound') showHint();
    // Ringback is caller-side; peer isn't audible yet. No vibration either -
    // the caller already knows they just started the call.
  }

  function startRingtone() {
    if (ringPref === 'silent') {
      // Vibrate-only still fires in "silent" when the attribute says silent?
      // No. Silent means silent. Explicit mute = no vibration too.
      return;
    }
    if (activeRing === 'ringtone') return;
    stopRing('switch to ringtone');
    activeRing = 'ringtone';
    armSafety();
    // Even in vibrate-only mode we try to resume the context so cycle timers
    // can still drive the vibration pattern.
    var ok = enableAudio('startRingtone');
    if (ringPref === 'vibrate') {
      try { if (navigator.vibrate) navigator.vibrate([300, 150, 400]); } catch (e) {}
      // Keep looping vibration; audio path simply plays into a 0 master gain.
      if (ok) playRingtoneCycle();
      return;
    }
    if (ok) playRingtoneCycle();
    else    showHint();
  }

  // Small 100 ms blip for "call came in while in-call" - audible but not an
  // actual ring. Routed through the same ctx/master so volume + mode apply.
  function playBlip() {
    if (ringPref === 'silent') return;
    if (ringPref === 'vibrate') { try { if (navigator.vibrate) navigator.vibrate(120); } catch (e) {} return; }
    if (!enableAudio('blip')) return;
    var ctx = ringCtx, now = ctx.currentTime;
    playTone(600, now, 0.11, 0.25);
    // Suspend soon after the blip finishes.
    setTimeout(function () { suspendIfIdle('after blip'); }, 300);
  }

  // Hook into every callState transition. This wraps the already-patched
  // setCallState from the PiP block, so both features chain cleanly.
  var _ringPrevSetCallState = setCallState;
  setCallState = function (nextState) {
    var prev = callState;
    _ringPrevSetCallState(nextState);
    if (prev === nextState) return;
    // Any transition out of a ringing state silences the ring, whatever
    // caused the transition (accept, decline, cancel, peer-left, call-end,
    // disconnect-triggered reconnect, in-call, back to idle, anything).
    if (prev === 'calling' || prev === 'ringing') stopRing('leaving ' + prev + ' -> ' + nextState);
    if (nextState === 'calling') startRingback();
    if (nextState === 'ringing') startRingtone();
    if (nextState === 'in-call') stopRing('entered in-call');
  };

  // Defensive stops - some code paths tear the call down WITHOUT routing
  // through setCallState (socket drop, server eviction, page unload).
  socket.on('disconnect',       function () { stopRing('socket disconnect'); });
  socket.on('session-replaced', function () { stopRing('session replaced'); });
  window.addEventListener('pagehide', function () { stopRing('page unload'); });
  window.addEventListener('beforeunload', function () { stopRing('before unload'); });

  // In-call overlap: a call-request while we are already in a call is
  // ignored by the main handler above. Socket.IO delivers to EVERY listener,
  // so this parallel one fires alongside without touching that logic - it
  // just adds a quiet blip so I know someone tried to reach me.
  socket.on('call-request', function () {
    if (callState === 'in-call') playBlip();
  });

  // Opt-in test hook - gated by the same flag the PiP block uses so the
  // production bundle never exposes anything.
  if (typeof window !== 'undefined' && window.__NOTES_TEST_HOOKS === true) {
    window.__NOTES_RING = {
      startRingback: startRingback,
      startRingtone: startRingtone,
      stopRing: stopRing,
      playBlip: playBlip,
      state: function () {
        return {
          activeRing: activeRing,
          ctxState: ringCtx ? ringCtx.state : null,
          oscillatorCount: ringOscillators.length,
          pref: ringPref,
          volume: ringVolume,
          cycleTimer: !!ringCycleTimer,
          safetyTimer: !!ringSafetyTimer,
          hintVisible: ringHintEl ? !ringHintEl.hidden : null,
          masterGain: ringMaster ? ringMaster.gain.value : null
        };
      },
      setPrefForTest: function (p) {
        ringPref = p;
        syncRingUi();
        if (p === 'silent') stopRing('pref=silent');
      },
      setVolumeForTest: function (v) {
        ringVolume = Math.max(0, Math.min(1, v));
        applyMasterVolume();
      }
    };
  }
  // ---------- end ring sounds ----------

  // ---------- Video fit mode (cover / contain / fill) ----------
  var FIT_KEY = 'notes.view.fit';
  function applyFitMode(mode) {
    var valid = (mode === 'cover' || mode === 'contain' || mode === 'fill') ? mode : 'cover';
    // Applied to BOTH camera tiles so local and remote stay consistent.
    // The screen tile is deliberately excluded: a cropped screen is
    // unreadable, so it is always 'contain' (owned by CSS, which can win
    // there precisely because nothing writes it inline).
    localVideo.style.objectFit = valid;
    // A peer in landscape overrides the preference for their tile only -
    // otherwise selecting 'cover' would re-crop the rotated frame that
    // applyPeerOrientation just letterboxed.
    if (tileRemote.classList.contains('dc-peer-landscape')) {
      remoteVideo.style.objectFit = 'contain';
    } else {
      remoteVideo.style.objectFit = valid;
    }
    // 'contain' letterboxes, so the black bars should read as intentional.
    tileLocal.classList.toggle('dc-fit-contain', valid === 'contain');
    tileRemote.classList.toggle('dc-fit-contain', valid === 'contain');
    log('video fit ->', valid);
  }
  (function initFitMode() {
    var saved = 'cover';
    try { saved = localStorage.getItem(FIT_KEY) || 'cover'; } catch (e) {}
    fitSelect.value = saved;
    applyFitMode(saved);
  })();
  fitSelect.addEventListener('change', function () {
    var v = fitSelect.value;
    try { localStorage.setItem(FIT_KEY, v); } catch (e) {}
    applyFitMode(v);
  });

  // Old draggable-PiP pipeline removed: the generalised drag+resize system
  // in the pin / feature-D block above replaces it. These shims stay for
  // the one caller (resetFocus) that cleared the old inline positions.
  function resetPipPosition() {
    [tileLocal, tileRemote, tileScreen].forEach(function (el) {
      el.classList.remove('dc-pip-dragging');
    });
  }

  // ---------- Landscape orientation during a call ----------
  // Both devices are Android, so the lock API is worth trying. Firefox
  // mobile does not implement it, hence the try/catch and the passive
  // fallback: the CSS media query reorganises the layout anyway if the
  // user just turns the phone themselves.
  var orientationLocked = false;

  async function lockLandscape() {
    if (!screen.orientation || typeof screen.orientation.lock !== 'function') {
      log('orientation.lock unavailable - relying on the media query');
      return;
    }
    try {
      await screen.orientation.lock('landscape');
      orientationLocked = true;
      log('orientation locked to landscape');
    } catch (err) {
      // Common and harmless: unsupported, or the browser requires
      // fullscreen first. The media query still handles a manual rotate.
      log('orientation lock refused:', err && err.name, err && err.message);
    }
  }

  function unlockOrientation() {
    if (!orientationLocked || !screen.orientation || typeof screen.orientation.unlock !== 'function') return;
    try { screen.orientation.unlock(); log('orientation unlocked'); } catch (e) {}
    orientationLocked = false;
  }

  // Passive path: re-clamp the PiP whenever the viewport flips, so a tile
  // that was dragged somewhere cannot end up off-screen after rotating.
  function onViewportFlip() {
    pipTiles().forEach(function (el) {
      if (el.style.left) setPipPosition(el, el.offsetLeft, el.offsetTop);
    });
  }
  window.addEventListener('orientationchange', function () { setTimeout(onViewportFlip, 250); });
  if (screen.orientation && screen.orientation.addEventListener) {
    screen.orientation.addEventListener('change', function () { setTimeout(onViewportFlip, 250); });
  }

  // ---------- Chat ----------
  var chatPanel = document.getElementById('chat-panel');
  var chatLog = document.getElementById('chat-log');
  var chatInput = document.getElementById('chat-input');
  var chatSend = document.getElementById('chat-send');
  var chatBtn = document.getElementById('chat-btn');
  var chatClose = document.getElementById('chat-close');
  var chatImageBtn = document.getElementById('chat-image-btn');
  var chatAudioBtn = document.getElementById('chat-audio-btn');
  var chatFile = document.getElementById('chat-file');
  var unreadDot = document.getElementById('unread-dot');
  var lightbox = document.getElementById('chat-lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var profileBtn = document.getElementById('profile-btn');
  var chatToasts = document.getElementById('chat-toasts');
  var typingIndicator = document.getElementById('typing-indicator');
  var typingWho = document.getElementById('typing-who');

  var historyLoaded = false;
  var renderedKeys = Object.create(null);

  function authHeaders(extra) {
    var h = { 'Authorization': 'Bearer ' + (window.__SESSION_KEY || '') };
    if (extra) { for (var k in extra) h[k] = extra[k]; }
    return h;
  }
  function mediaUrl(id) {
    return '/api/media/' + encodeURIComponent(id) + '?k=' + encodeURIComponent(window.__SESSION_KEY || '');
  }
  function timeLabel(ts) {
    return new Date(ts || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  // Day separators: "Today" and "Yesterday" are what you actually want to
  // read; anything older gets a real date.
  function dayKey(ts) {
    var d = new Date(ts || Date.now());
    return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
  }
  function dayLabel(ts) {
    var d = new Date(ts || Date.now());
    var today = new Date();
    var yesterday = new Date(); yesterday.setDate(today.getDate() - 1);
    if (dayKey(d.getTime()) === dayKey(today.getTime())) return 'Today';
    if (dayKey(d.getTime()) === dayKey(yesterday.getTime())) return 'Yesterday';
    var sameYear = d.getFullYear() === today.getFullYear();
    return d.toLocaleDateString([], sameYear
      ? { weekday: 'short', day: 'numeric', month: 'short' }
      : { day: 'numeric', month: 'short', year: 'numeric' });
  }
  // Correlation is by client-generated id, never by timestamp: the server
  // stamps its own clock, so the two never match.
  function msgKey(m) {
    if (m.id) return 'id|' + m.id;
    if (m.cid) return 'cid|' + m.cid;
    return m.sender + '|' + m.timestamp + '|' + String(m.content).slice(0, 40);
  }

  function renderMessage(m, pending) {
    var key = msgKey(m);
    if (renderedKeys[key]) return renderedKeys[key];

    var wrap = document.createElement('div');
    wrap.className = 'dc-msg ' + (m.sender === myId ? 'dc-msg-mine' : 'dc-msg-theirs');
    if (pending) wrap.classList.add('dc-msg-pending');

    if (m.type === 'image') {
      var img = document.createElement('img');
      img.className = 'dc-msg-image';
      img.src = mediaUrl(m.content);
      img.alt = 'image';
      img.addEventListener('click', function () {
        lightboxImg.src = img.src;
        lightbox.hidden = false;
      });
      wrap.appendChild(img);
    } else if (m.type === 'audio') {
      var audio = document.createElement('audio');
      audio.className = 'dc-msg-audio';
      audio.controls = true;
      audio.preload = 'none';
      audio.src = mediaUrl(m.content);
      wrap.appendChild(audio);
    } else {
      var bubble = document.createElement('div');
      bubble.className = 'dc-msg-bubble';
      bubble.textContent = m.content;   // textContent, never innerHTML
      wrap.appendChild(bubble);
    }

    var meta = document.createElement('div');
    meta.className = 'dc-msg-time';
    var timeSpan = document.createElement('span');
    timeSpan.textContent = timeLabel(m.timestamp);
    meta.appendChild(timeSpan);
    // Receipts only make sense on our own messages - we already know we
    // read theirs.
    if (m.sender === myId) {
      var ticks = document.createElement('span');
      ticks.className = 'dc-msg-ticks';
      ticks.textContent = pending ? '·' : '✓';   // middot while in flight, then one tick
      ticks.title = pending ? 'Sending' : 'Delivered';
      meta.appendChild(ticks);
      wrap.dataset.ts = String(m.timestamp || Date.now());
    }
    wrap.appendChild(meta);

    var empty = chatLog.querySelector('.dc-chat-empty');
    if (empty && empty.parentNode) empty.parentNode.removeChild(empty);

    // Day separator, inserted only when the day actually changes.
    var thisDay = dayKey(m.timestamp);
    if (lastRenderedDay !== thisDay) {
      lastRenderedDay = thisDay;
      var sep = document.createElement('div');
      sep.className = 'dc-day-sep';
      var sepText = document.createElement('span');
      sepText.textContent = dayLabel(m.timestamp);
      sep.appendChild(sepText);
      chatLog.appendChild(sep);
    }

    chatLog.appendChild(wrap);
    chatLog.scrollTop = chatLog.scrollHeight;
    renderedKeys[key] = wrap;
    if (m.cid) renderedKeys['cid|' + m.cid] = wrap;
    if (m.sender === myId) applySeenUpTo(peerSeenUpTo);
    return wrap;
  }

  // ---------- Read receipts ----------
  var peerSeenUpTo = 0;    // newest timestamp of OURS that the peer has seen
  var mySeenUpTo = 0;      // newest timestamp of THEIRS that we have seen
  var lastRenderedDay = null;

  function applySeenUpTo(ts) {
    peerSeenUpTo = Math.max(peerSeenUpTo || 0, ts || 0);
    if (!peerSeenUpTo) return;
    var mine = chatLog.querySelectorAll('.dc-msg-mine[data-ts]');
    for (var i = 0; i < mine.length; i++) {
      var el = mine[i];
      if (el.classList.contains('dc-msg-pending') || el.classList.contains('dc-msg-failed')) continue;
      var seen = Number(el.dataset.ts) <= peerSeenUpTo;
      el.classList.toggle('dc-msg-seen', seen);
      var t = el.querySelector('.dc-msg-ticks');
      if (t) {
        t.textContent = seen ? '✓✓' : '✓';
        t.title = seen ? 'Seen' : 'Delivered';
      }
    }
  }

  // Only report as seen what we could actually have read: the panel is
  // open AND the tab is in front. Marking messages read behind a closed
  // panel would make the receipt a lie.
  function reportSeen() {
    if (chatPanel.hidden || document.visibilityState !== 'visible') return;
    if (!mySeenUpTo) return;
    socket.emit('chat-seen', { sender: myId, upTo: mySeenUpTo });
    log('-> chat-seen upTo', mySeenUpTo);
  }

  socket.on('chat-seen', function (msg) {
    if (!msg || msg.sender === myId) return;
    log('<- chat-seen upTo', msg.upTo);
    applySeenUpTo(Number(msg.upTo) || 0);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') reportSeen();
  });

  function settle(m) {
    // A message we already drew optimistically has come back from the server.
    if (!m.cid) return false;
    var prov = renderedKeys['cid|' + m.cid];
    if (!prov) return false;
    prov.classList.remove('dc-msg-pending');
    // The server's clock is authoritative, so the receipt comparison has to
    // use its timestamp rather than the optimistic local one.
    if (m.timestamp) prov.dataset.ts = String(m.timestamp);
    var t = prov.querySelector('.dc-msg-ticks');
    if (t && !prov.classList.contains('dc-msg-seen')) {
      t.textContent = '✓';
      t.title = 'Delivered';
    }
    renderedKeys[msgKey(m)] = prov;
    applySeenUpTo(peerSeenUpTo);
    return true;
  }

  async function loadHistory() {
    if (historyLoaded) return;
    historyLoaded = true;
    try {
      var r = await fetch('/api/history', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: '{}'
      });
      var data = await r.json();
      (data.messages || []).forEach(function (m) {
        renderMessage(m, false);
        // Loading history means we have now seen everything in it.
        if (m.sender !== myId) mySeenUpTo = Math.max(mySeenUpTo, Number(m.timestamp) || 0);
      });
      if (!chatLog.children.length) {
        var e = document.createElement('div');
        e.className = 'dc-chat-empty';
        e.textContent = 'No messages yet.';
        chatLog.appendChild(e);
      }
    } catch (err) {
      log('history load failed', err && err.message);
      historyLoaded = false;
      // Say so rather than showing an unexplained empty panel. Live
      // messages still work over the socket; only stored history is down.
      if (!chatLog.children.length) {
        var w = document.createElement('div');
        w.className = 'dc-chat-empty';
        w.textContent = 'History unavailable - new messages will still arrive.';
        chatLog.appendChild(w);
      }
    }
  }

  function openChat() {
    chatPanel.hidden = false;
    unreadDot.hidden = true;
    // Opening the panel is the moment their messages are actually seen.
    loadHistory().then(reportSeen, reportSeen);
    reportSeen();
    setTimeout(function () { chatInput.focus(); }, 50);
  }
  chatBtn.addEventListener('click', function () {
    if (chatPanel.hidden) openChat(); else chatPanel.hidden = true;
  });
  chatClose.addEventListener('click', function () {
    chatPanel.hidden = true;
    clearTimeout(typingSendTimer);
    sendTyping(false);
  });
  lightbox.addEventListener('click', function () { lightbox.hidden = true; lightboxImg.src = ''; });

  function sendText() {
    var text = (chatInput.value || '').trim();
    if (!text) return;
    var cid = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    renderMessage({ sender: myId, type: 'text', content: text, timestamp: Date.now(), cid: cid }, true);
    socket.emit('chat-send', { sender: myId, text: text, cid: cid });
    chatInput.value = '';
    chatInput.style.height = '';
    clearTimeout(typingSendTimer);
    sendTyping(false);
  }
  chatSend.addEventListener('click', sendText);
  chatInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendText(); }
  });
  chatInput.addEventListener('input', function () {
    chatInput.style.height = 'auto';
    chatInput.style.height = Math.min(chatInput.scrollHeight, 100) + 'px';

    if (chatInput.value.trim()) {
      sendTyping(true);
      // Stop 1.5s after the last keystroke, not on a timer from the first.
      clearTimeout(typingSendTimer);
      typingSendTimer = setTimeout(function () { sendTyping(false); }, 1500);
    } else {
      clearTimeout(typingSendTimer);
      sendTyping(false);
    }
  });
  chatInput.addEventListener('blur', function () {
    clearTimeout(typingSendTimer);
    sendTyping(false);
  });

  socket.on('chat-message', function (m) {
    // An arriving message means something is happening worth looking at;
    // it must not be possible to get locked out while reading one.
    if (noteCallActivity) noteCallActivity('chat message', false);
    if (!m) return;
    if (m.sender === myId && settle(m)) return;   // our own echo
    renderMessage(m, false);
    if (m.sender !== myId) {
      // They are clearly done typing if a message arrived.
      hideTyping();
      mySeenUpTo = Math.max(mySeenUpTo, Number(m.timestamp) || Date.now());
      if (chatPanel.hidden) {
        unreadDot.hidden = false;
        showChatToast(m);
      } else {
        reportSeen();
      }
    }
  });

  // ---------- Corner toast for messages arriving with the panel closed ----------
  function toastPreview(m) {
    if (m.type === 'image') return 'Sent a photo';
    if (m.type === 'audio') return 'Sent a voice note';
    var t = String(m.content || '');
    return t.length > 90 ? t.slice(0, 89) + '…' : t;
  }

  function showChatToast(m) {
    if (!chatToasts) return;
    var el = document.createElement('div');
    el.className = 'dc-toast';

    var av = document.createElement('div');
    av.className = 'dc-toast-avatar';
    av.textContent = initialOf(peerName);
    av.style.background = colorForName(peerName);
    el.appendChild(av);

    var body = document.createElement('div');
    body.className = 'dc-toast-body';
    var who = document.createElement('div');
    who.className = 'dc-toast-who';
    who.textContent = peerName;
    var txt = document.createElement('div');
    txt.className = 'dc-toast-text';
    txt.textContent = toastPreview(m);   // textContent, never innerHTML
    body.appendChild(who);
    body.appendChild(txt);
    el.appendChild(body);

    // Clicking the toast is the fast path to the conversation.
    el.addEventListener('click', function () {
      openChat();
      dismissToast(el);
    });

    chatToasts.appendChild(el);
    // Cap the stack so a burst cannot cover the call.
    while (chatToasts.children.length > 3) chatToasts.removeChild(chatToasts.firstChild);
    setTimeout(function () { dismissToast(el); }, 5000);
  }

  function dismissToast(el) {
    if (!el || !el.parentNode) return;
    el.classList.add('dc-toast-out');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
  }

  // ---------- Typing indicator ----------
  var typingSendTimer = 0;
  var typingClearTimer = 0;
  var lastTypingSent = 0;

  function sendTyping(on) {
    // Throttled: one "typing" ping per 2s while keys are flowing, and an
    // immediate "stopped" so the dots never stick.
    var now = Date.now();
    if (on && now - lastTypingSent < 2000) return;
    lastTypingSent = on ? now : 0;
    socket.emit('chat-typing', { sender: myId, typing: on });
  }

  function showTyping() {
    typingWho.textContent = peerName;
    typingIndicator.hidden = false;
    chatLog.scrollTop = chatLog.scrollHeight;
    // Safety net: if their "stopped" ping is lost, the dots still go away.
    clearTimeout(typingClearTimer);
    typingClearTimer = setTimeout(hideTyping, 6000);
  }
  function hideTyping() {
    clearTimeout(typingClearTimer);
    typingIndicator.hidden = true;
  }

  socket.on('chat-typing', function (msg) {
    if (!msg || msg.sender === myId) return;
    if (msg.typing) showTyping(); else hideTyping();
  });
  socket.on('chat-stored', function (m) { if (m) settle(m); });
  socket.on('chat-store-failed', function (info) {
    // Delivered live but not persisted: mark it so it is not mistaken for
    // part of the permanent history.
    if (!info || !info.cid) return;
    var el = renderedKeys['cid|' + info.cid];
    if (el) { el.classList.remove('dc-msg-pending'); el.classList.add('dc-msg-failed'); }
  });

  // --- images: downscale before upload so we do not burn VM disk ---
  chatImageBtn.addEventListener('click', function () { chatFile.click(); });
  chatFile.addEventListener('change', async function () {
    var file = chatFile.files && chatFile.files[0];
    chatFile.value = '';
    if (!file) return;
    try {
      var blob = await compressImage(file, 1280, 0.82);
      await uploadMedia(blob, 'image', 'image/jpeg');
    } catch (err) {
      log('image upload failed', err && err.message);
      setStatus('Could not send image', 'error');
    }
  });

  function compressImage(file, maxDim, quality) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        URL.revokeObjectURL(url);
        var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        var cw = Math.round(img.width * scale), ch = Math.round(img.height * scale);
        var canvas = document.createElement('canvas');
        canvas.width = cw; canvas.height = ch;
        canvas.getContext('2d').drawImage(img, 0, 0, cw, ch);
        canvas.toBlob(function (blob) {
          blob ? resolve(blob) : reject(new Error('encode failed'));
        }, 'image/jpeg', quality);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('decode failed')); };
      img.src = url;
    });
  }

  async function uploadMedia(blob, kind, mime) {
    var q = '?sender=' + encodeURIComponent(myId) + '&kind=' + kind + '&mime=' + encodeURIComponent(mime);
    var r = await fetch('/api/media' + q, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/octet-stream' }),
      body: blob
    });
    if (!r.ok) throw new Error('upload HTTP ' + r.status);
    return r.json();   // the server broadcasts chat-message itself
  }

  // --- voice notes: hold to record, release to send ---
  var recorder = null, recChunks = [], recStream = null;

  async function startRecording() {
    if (recorder) return;
    try {
      recStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
    } catch (err) { setStatus('Mic permission needed', 'error'); return; }
    var mime = (window.MediaRecorder && MediaRecorder.isTypeSupported('audio/webm;codecs=opus'))
      ? 'audio/webm;codecs=opus' : 'audio/webm';
    recChunks = [];
    try {
      recorder = new MediaRecorder(recStream, { mimeType: mime, audioBitsPerSecond: 32000 });
    } catch (err) {
      recorder = new MediaRecorder(recStream);
    }
    recorder.ondataavailable = function (e) { if (e.data && e.data.size) recChunks.push(e.data); };
    recorder.start();
    chatAudioBtn.classList.add('is-recording');
  }

  async function stopRecording(send) {
    if (!recorder) return;
    var rec = recorder, stream = recStream;
    recorder = null; recStream = null;
    chatAudioBtn.classList.remove('is-recording');
    await new Promise(function (resolve) { rec.onstop = resolve; try { rec.stop(); } catch (e) { resolve(); } });
    try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    if (!send || !recChunks.length) { recChunks = []; return; }
    var blob = new Blob(recChunks, { type: 'audio/webm' });
    recChunks = [];
    if (blob.size < 1200) return;   // a stray tap, not a voice note
    try { await uploadMedia(blob, 'audio', 'audio/webm'); }
    catch (err) { log('audio upload failed', err && err.message); setStatus('Could not send audio', 'error'); }
  }

  chatAudioBtn.addEventListener('pointerdown', function (e) { e.preventDefault(); startRecording(); });
  chatAudioBtn.addEventListener('pointerup', function () { stopRecording(true); });
  chatAudioBtn.addEventListener('pointerleave', function () { if (recorder) stopRecording(false); });
  chatAudioBtn.addEventListener('pointercancel', function () { if (recorder) stopRecording(false); });

  // --- switch profile (someone opening the site on another device) ---
  profileBtn.addEventListener('click', function () {
    if (typeof window.__pickProfile !== 'function') return;
    window.__pickProfile(function (p) {
      myProfile = p; myId = p.id; myName = p.label;
      applyIdentity();
      socket.emit('hello', { name: myName });
      // Redraw the log so the mine/theirs sides swap correctly.
      chatLog.innerHTML = '';
      renderedKeys = Object.create(null);
      historyLoaded = false;
      // Receipts and day separators are per-identity state too, so they
      // have to be reset with the log or the redraw inherits stale ticks.
      lastRenderedDay = null;
      peerSeenUpTo = 0;
      mySeenUpTo = 0;
      if (!chatPanel.hidden) loadHistory();
      log('profile switched to', p.id);
    });
  });

  // ---------- Session replaced by a newer one ----------
  // The server evicts an older socket when the same identity reconnects.
  // Say so plainly instead of leaving a tab that silently stopped working.
  socket.on('session-replaced', function (msg) {
    var reason = (msg && msg.reason) || 'replaced by a newer session';
    log('session replaced:', reason);
    // socket.io does not auto-reconnect after a server-side disconnect, but
    // be explicit so this tab cannot race the new one for the identity.
    try { socket.disconnect(); } catch (e) {}
    try { if (localStream) localStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}

    var el = document.createElement('div');
    el.className = 'dc-replaced';
    el.innerHTML =
      '<div class="dc-replaced-card">' +
      '  <div class="dc-replaced-title">Session taken over</div>' +
      '  <div class="dc-replaced-body">This tab was ' + reason +
      '. Only one session per person can be active at a time.</div>' +
      '  <button type="button">Back to notes</button>' +
      '</div>';
    document.body.appendChild(el);
    el.querySelector('button').addEventListener('click', function () {
      window.location.reload();
    });
  });

  // ---------- Per-participant local volume ----------
  // Purely local playback level: it changes the <audio>/<video> element's
  // volume and sends nothing over the connection.
  var VOLUME_KEY = 'notes.volume.peer';
  var peerVolume = 1;
  try {
    var savedVol = parseFloat(localStorage.getItem(VOLUME_KEY));
    if (!isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) peerVolume = savedVol;
  } catch (e) {}

  function applyPeerVolume(v) {
    peerVolume = Math.max(0, Math.min(1, v));
    remoteAudio.volume = peerVolume;
    // The video element carries the same stream; keep it in step so the
    // level does not depend on which element the browser actually plays.
    try { remoteVideo.volume = peerVolume; } catch (e) {}
    // Deliberately NOT the shared screen: a video's soundtrack and a
    // person's voice need separate levels, so the screen tile has its own
    // slider (applyScreenVolume).
    try { localStorage.setItem(VOLUME_KEY, String(peerVolume)); } catch (e) {}
  }
  applyPeerVolume(peerVolume);

  var volumePopover = null;
  function closeVolumePopover() {
    if (!volumePopover) return;
    volumePopover.remove();
    volumePopover = null;
    document.removeEventListener('pointerdown', onOutsideVolume, true);
  }
  function onOutsideVolume(e) {
    if (volumePopover && !volumePopover.contains(e.target)) closeVolumePopover();
  }

  function openVolumePopover(x, y) {
    closeVolumePopover();
    var pop = document.createElement('div');
    pop.className = 'dc-volume';
    pop.innerHTML =
      '<div class="dc-volume-title"><span id="vol-name"></span>' +
      '<span class="dc-volume-value" id="vol-val"></span></div>' +
      '<input type="range" min="0" max="100" step="1" id="vol-range" />';
    document.body.appendChild(pop);

    var nameEl = pop.querySelector('#vol-name');
    var valEl = pop.querySelector('#vol-val');
    var range = pop.querySelector('#vol-range');
    nameEl.textContent = peerName + ' volume';
    range.value = Math.round(peerVolume * 100);

    function paint() {
      var pct = parseInt(range.value, 10);
      valEl.textContent = pct === 0 ? 'Muted' : pct + '%';
      valEl.classList.toggle('dc-volume-muted', pct === 0);
    }
    paint();
    range.addEventListener('input', function () {
      applyPeerVolume(parseInt(range.value, 10) / 100);
      paint();
    });

    // Keep it on screen regardless of where the press landed.
    var r = pop.getBoundingClientRect();
    var px = Math.min(Math.max(8, x), window.innerWidth - r.width - 8);
    var py = Math.min(Math.max(8, y), window.innerHeight - r.height - 8);
    pop.style.left = px + 'px';
    pop.style.top = py + 'px';

    volumePopover = pop;
    // Defer so the press that opened it does not immediately close it.
    setTimeout(function () {
      document.addEventListener('pointerdown', onOutsideVolume, true);
    }, 0);
  }

  // Desktop: right-click. Mobile: long-press. Only on the remote tile -
  // your own playback is muted on purpose to avoid echo, so a slider there
  // would do nothing.
  tileRemote.addEventListener('contextmenu', function (e) {
    if (!hasRemoteMedia) return;
    e.preventDefault();
    openVolumePopover(e.clientX, e.clientY);
  });

  var pressTimer = 0, pressX = 0, pressY = 0;
  tileRemote.addEventListener('pointerdown', function (e) {
    if (!hasRemoteMedia) return;
    if (e.target.closest && e.target.closest('.dc-tile-expand, .dc-tile-shrink')) return;
    pressX = e.clientX; pressY = e.clientY;
    clearTimeout(pressTimer);
    pressTimer = setTimeout(function () { openVolumePopover(pressX, pressY); }, 550);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (evt) {
    tileRemote.addEventListener(evt, function () { clearTimeout(pressTimer); });
  });
  tileRemote.addEventListener('pointermove', function (e) {
    // A drag is not a long-press.
    if (Math.abs(e.clientX - pressX) > 10 || Math.abs(e.clientY - pressY) > 10) clearTimeout(pressTimer);
  });

  // Re-apply the chosen level whenever a new remote stream arrives.
  socket.on('peer-joined', function () { applyPeerVolume(peerVolume); });

  // ---------- Screen sharing ----------
  //
  // The share is an ADDITIONAL track on its own MediaStream, not a
  // replacement for the camera. The earlier replaceTrack approach needed no
  // renegotiation, which is why it was chosen, but it meant the person
  // sharing vanished from the call - you got their screen instead of their
  // face. Adding a track costs one renegotiation and gives three tiles.
  var isSharing = false;
  var localScreenStream = null;
  var screenSenders = [];   // senders we added, so we can remove exactly those

  // Mobile browsers do not implement getDisplayMedia at all (neither
  // Android Chrome nor iOS Safari), so this is a capability check, not a
  // permission one - there is nothing to prompt for.
  var canShareScreen = !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia);
  if (!canShareScreen) {
    shareBtn.disabled = true;
    shareBtn.title = 'Screen sharing is not available in mobile browsers';
    shareBtn.classList.add('dc-ctrl-unavailable');
  }

  function setSharingUI(on) {
    isSharing = on;
    shareBtn.classList.toggle('dc-ctrl-sharing', on);
    shareBtn.title = on ? 'Stop sharing' : 'Share screen';
    tileScreen.classList.toggle('dc-sharing', on);
    shareBadge.hidden = !on;
    // The camera tile keeps its own identity now - it is no longer the
    // thing being replaced.
    localTileLabel.textContent = myName;
  }

  async function startScreenShare() {
    if (isSharing) return;
    if (!canShareScreen) {
      setStatus('Screen sharing is not available in mobile browsers', 'error');
      return;
    }
    // Tell them what to pick BEFORE the picker steals focus - once the OS
    // dialog is up they cannot read the page.
    setStatus('For YouTube or music, choose Chrome Tab and tick "Share tab audio"', 'connecting');
    await new Promise(function (r) { setTimeout(r, 900); });

    var stream;
    try {
      // NOTE ON FEATURE DETECTION: systemAudio / selfBrowserSurface are
      // getDisplayMedia *options*, not MediaTrackConstraints, so they do
      // NOT appear in getSupportedConstraints() - checking there would
      // always say "unsupported". Unknown members are ignored by older
      // browsers, so passing them unconditionally is both safe and the
      // only workable approach.
      stream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: { ideal: 30 } },
        audio: {
          echoCancellation: false,   // it is not a microphone; leave it alone
          noiseSuppression: false,
          autoGainControl: false
        },
        // Never offer whole-system audio: that would capture our own call
        // coming out of their speakers and loop it straight back.
        systemAudio: 'exclude',
        // And do not let them pick this very tab, which would capture the
        // call's own audio and video (hall of mirrors).
        selfBrowserSurface: 'exclude',
        // Let them switch which tab is shared without restarting the share.
        surfaceSwitching: 'include'
      });
    } catch (err) {
      // Cancelling the OS picker lands here (NotAllowedError/AbortError).
      // Nothing was changed yet, so just leave the UI exactly as it was.
      log('screen share cancelled or refused:', err && err.name);
      // The hint above is still on screen; put the status back.
      setStatus(callState === 'in-call' ? 'Connected' : 'Ready', callState === 'in-call' ? 'connected' : 'ready');
      return;
    }

    var vTrack = stream.getVideoTracks()[0];
    if (!vTrack) { log('getDisplayMedia returned no video track'); return; }
    var aTrack = stream.getAudioTracks()[0] || null;
    log('screen share got video=' + !!vTrack + ' audio=' + !!aTrack);

    localScreenStream = stream;
    screenSenders = [];
    if (pc) {
      // Both tracks go on the SAME stream, so the far side sees one stream
      // id and can match it against the id we announce below.
      screenSenders.push(pc.addTrack(vTrack, stream));
      if (aTrack) screenSenders.push(pc.addTrack(aTrack, stream));
      // addTrack fires negotiationneeded, which sends the offer.
      socket.emit('screen-share', { on: true, streamId: stream.id, audio: !!aTrack });
    }

    // Local preview. Muted, or the shared audio would play back through
    // our own speakers and feed straight into the microphone.
    screenVideo.srcObject = stream;
    screenVideo.muted = true;
    screenTileLabel.textContent = myName + "'s screen";
    hasScreenMedia = true;
    setSharingUI(true);
    refreshStage();
    // A share is almost always the thing you want to look at. Pinned
    // AUTOMATICALLY: if the user had already pinned something else by
    // hand, their pin wins.
    autoPinScreenIfFree();
    if (!aTrack) {
      // Actionable, because the fix is a checkbox they missed in the picker.
      setStatus('No audio was shared. To share sound, pick a Chrome Tab and tick "Share tab audio".', 'error');
    } else {
      setStatus('Sharing screen with audio', 'connected');
    }
    emitMediaState();
    log('screen share started, streamId=', stream.id);

    // The browser's own "Stop sharing" bar ends the track behind our back.
    vTrack.addEventListener('ended', function () {
      log('screen share ended by the browser UI');
      stopScreenShare();
    });
  }

  async function stopScreenShare() {
    if (!isSharing) return;

    // Remove exactly the senders we added. The camera sender is untouched,
    // which is the whole point of this design - the camera never stopped.
    if (pc) {
      screenSenders.forEach(function (s) {
        try { pc.removeTrack(s); } catch (e) { log('removeTrack failed', e && e.message); }
      });
      socket.emit('screen-share', { on: false });
    }
    screenSenders = [];

    try { if (localScreenStream) localScreenStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    localScreenStream = null;

    screenVideo.srcObject = null;
    hasScreenMedia = false;
    screenAudioCtl.hidden = true;
    screenAudioCtl.classList.remove('is-pinned');
    setSharingUI(false);
    // Only release the pin if it was auto. A user who pinned the screen
    // themselves gets no behaviour here - the screen tile just disappears
    // and the pin-cleanup hook on refreshStage unpins when there's nothing
    // left to pin to.
    releaseAutoPin('local share ended');
    refreshStage();
    emitMediaState();
    // The sharing message outlived the share otherwise, leaving a stale
    // "no audio" warning on screen after the share was long gone.
    setStatus(callState === 'in-call' ? 'Connected' : 'Ready',
              callState === 'in-call' ? 'connected' : 'ready');
    log('screen share stopped; camera was never interrupted');
  }

  shareBtn.addEventListener('click', function () {
    if (isSharing) stopScreenShare(); else startScreenShare();
  });

  // The peer tells us which of their streams is the screen.
  socket.on('screen-share', function (msg) {
    if (!msg) return;
    log('<- screen-share', msg.on ? ('on id=' + msg.streamId + ' audio=' + !!msg.audio) : 'off');
    remoteScreenStreamId = msg.on ? (msg.streamId || null) : null;
    peerScreenHasAudio = !!(msg.on && msg.audio);
    if (msg.on) {
      // Say so up front: silence during a shared video otherwise looks
      // like a bug on this side rather than a missed checkbox on theirs.
      setStatus(msg.audio ? (peerName + ' is sharing their screen')
                          : (peerName + ' is sharing without audio'),
                msg.audio ? 'connected' : 'connecting');
      // A share is the thing you want to look at, so expand it for the
      // viewer too - not just for the person doing the sharing. They can
      // unpin it with the tile's own pin button.
      autoPinScreenIfFree();
    } else {
      releaseAutoPin('peer share ended');
    }
    refreshScreenVolumeUI();
    if (!msg.on) {
      // Drop the stream we were treating as theirs so the tile clears even
      // if the removetrack event is slow to arrive.
      Object.keys(remoteStreams).forEach(function (id) {
        if (!remoteStreams[id].getTracks().some(function (t) { return t.readyState === 'live'; })) {
          delete remoteStreams[id];
        }
      });
      if (!localScreenStream) {
        screenVideo.srcObject = null;
        hasScreenMedia = false;
      }
      if (focusMode === 'screen' && !localScreenStream) releaseAutoPin('peer screen gone');
    }
    routeRemoteStreams();
  });

  // Sharing must not survive the call ending.
  socket.on('call-end', function () { if (isSharing) stopScreenShare(); });
  socket.on('peer-left', function () { if (isSharing) stopScreenShare(); });

  setCallState('idle');
  loadBirthday();   // BIRTHDAY
  initMedia();
})();
