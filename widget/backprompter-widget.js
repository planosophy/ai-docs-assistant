/**
 * Backprompter floating chat widget.
 *
 * Usage (any site — plain HTML, Docusaurus, MkDocs, VitePress, ...):
 *
 *   <script src="/path/to/backprompter-widget.js" data-app-id="YOUR_APP_ID"></script>
 *
 * or, if your framework loads scripts without attributes, set a global before it loads:
 *
 *   <script>window.BACKPROMPTER_APP_ID = "YOUR_APP_ID";</script>
 *   <script src="/path/to/backprompter-widget.js"></script>
 *
 * Optional data attributes (or window.BACKPROMPTER_WIDGET = {...} with the same keys):
 *   data-color="#2563eb"       button + accent color
 *   data-position="right"      "right" | "left"
 *   data-label="Ask AI"        button content (text or emoji; default is a speech balloon)
 *   data-title="Docs assistant" iframe title / aria label
 *   data-width="480"           chat window width in px
 *   data-height="780"          chat window height in px
 */
(function () {
  'use strict';

  var script = document.currentScript;
  var cfg = (typeof window !== 'undefined' && window.BACKPROMPTER_WIDGET) || {};
  function opt(name, fallback) {
    if (script && script.dataset && script.dataset[name] != null) return script.dataset[name];
    if (cfg[name] != null) return cfg[name];
    return fallback;
  }

  var appId = opt('appId', window.BACKPROMPTER_APP_ID);
  if (!appId) {
    console.warn('[backprompter-widget] Missing app id: set data-app-id on the script tag or window.BACKPROMPTER_APP_ID.');
    return;
  }

  var color = opt('color', '#2563eb');
  var side = opt('position', 'right') === 'left' ? 'left' : 'right';
  // Custom text label (data-label) overrides the default Backprompter robot logo.
  var label = opt('label', null);
  var title = opt('title', 'Chat assistant');
  var width = parseInt(opt('width', 480), 10) || 480;
  var height = parseInt(opt('height', 780), 10) || 780;
  var chatUrl = 'https://bptr-chat.web.app/#/' + encodeURIComponent(appId);

  // Backprompter logo \u2014 inline so no extra asset is needed; currentColor picks up the
  // button's text color.
  var LOGO_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 100" fill="none" stroke="currentColor"' +
    ' stroke-width="7" stroke-linecap="round" stroke-linejoin="round" width="34" height="26" aria-hidden="true">' +
    '<line x1="64" y1="26" x2="82" y2="8"/>' +
    '<rect x="9" y="45" width="11" height="22" rx="4.5"/>' +
    '<rect x="80" y="45" width="11" height="22" rx="4.5"/>' +
    '<rect x="20" y="26" width="60" height="58" rx="9"/>' +
    '<path d="M45 84 v8 h10 v-8"/>' +
    '<circle cx="38" cy="50" r="5.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="62" cy="50" r="5.5" fill="currentColor" stroke="none"/>' +
    '<line x1="41" y1="68" x2="59" y2="68"/>' +
    '<g transform="translate(110,53)">' +
    '<line x1="0" y1="-13" x2="0" y2="13"/>' +
    '<line x1="-11.3" y1="-6.5" x2="11.3" y2="6.5"/>' +
    '<line x1="-11.3" y1="6.5" x2="11.3" y2="-6.5"/>' +
    '</g></svg>';

  function init() {
    if (document.getElementById('bpChatBtn')) return; // avoid double-inject on SPA re-mounts

    var btn = document.createElement('button');
    btn.id = 'bpChatBtn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Open chat');
    function showClosedFace() {
      if (label) { btn.textContent = label; } else { btn.innerHTML = LOGO_SVG; }
    }
    showClosedFace();
    btn.style.cssText =
      'position:fixed;bottom:20px;' + side + ':20px;width:60px;height:60px;' +
      'display:flex;align-items:center;justify-content:center;' +
      'border:none;border-radius:50%;background:' + color + ';color:#fff;' +
      'font-size:24px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.15);z-index:9999;';

    var win = document.createElement('div');
    win.id = 'bpChatWindow';
    win.style.cssText =
      'position:fixed;bottom:90px;' + side + ':20px;width:' + width + 'px;max-width:calc(100vw - 40px);' +
      'height:' + height + 'px;max-height:calc(100vh - 120px);display:none;' +
      'background:#fff;border-radius:12px;overflow:hidden;' +
      'box-shadow:0 5px 24px rgba(0,0,0,.2);z-index:9999;';

    var frame = document.createElement('iframe');
    frame.title = title;
    frame.style.cssText = 'width:100%;height:100%;border:none;';
    // src is set on first open so the chat doesn't load for visitors who never click.
    win.appendChild(frame);

    btn.addEventListener('click', function () {
      if (!frame.src) frame.src = chatUrl;
      var open = win.style.display !== 'flex';
      win.style.display = open ? 'flex' : 'none';
      if (open) { btn.textContent = '\u2715'; } else { showClosedFace(); }
      btn.setAttribute('aria-label', open ? 'Close chat' : 'Open chat');
    });

    document.body.appendChild(btn);
    document.body.appendChild(win);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
