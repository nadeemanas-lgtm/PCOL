// On-screen buttons for touch devices. They send the same keyboard keys the PC game uses.
(function () {
  if (!('ontouchstart' in window) && !(navigator.maxTouchPoints > 0)) return;
  var css = document.createElement('style');
  css.textContent =
    '#tc{position:fixed;left:0;right:0;bottom:0;z-index:5000;pointer-events:none;font-family:sans-serif}' +
    '#tc .b{position:absolute;pointer-events:auto;width:62px;height:62px;border-radius:50%;' +
    'background:rgba(15,13,5,.55);border:2px solid rgba(213,213,213,.45);color:#d5d5d5;font-size:15px;font-weight:bold;' +
    'display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.05;' +
    '-webkit-user-select:none;user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent}' +
    '#tc .b.on{background:rgba(255,174,47,.8);color:#000}' +
    '.message-box{pointer-events:none!important;bottom:auto!important;top:62px;opacity:.88}' +
    '.message-box button,.message-box .close-icon-s,.message-box .box-body{pointer-events:auto}' +
    '#tc-toggle{position:fixed;left:50%;margin-left:-19px;bottom:6px;z-index:5001;width:38px;height:38px;border-radius:50%;' +
    'background:rgba(15,13,5,.55);border:2px solid rgba(213,213,213,.45);color:#d5d5d5;font:bold 14px sans-serif;' +
    'display:flex;align-items:center;justify-content:center;touch-action:none}';
  document.head.appendChild(css);
  var keys = [ // label, keyCode, css position
    ['◀', 65, 'left:16px;bottom:96px'],   // A  turn left
    ['▶', 68, 'left:96px;bottom:96px'],   // D  turn right
    ['AIM',    87, 'left:56px;bottom:170px'],  // W  aiming mode
    ['STAND',  83, 'left:56px;bottom:22px'],   // S  stand up
    ['VIEW',   82, 'right:16px;bottom:22px'],  // R  reset view
    ['SHOT',   32, 'right:16px;bottom:96px'],  // Space  take the shot
    ['CLEAR\nSPIN', 67, 'right:96px;bottom:22px']  // C  clear spin
  ];
  var wrap = document.createElement('div'); wrap.id = 'tc';
  var NAMES = { 65: ['a', 'KeyA'], 68: ['d', 'KeyD'], 87: ['w', 'KeyW'], 83: ['s', 'KeyS'], 82: ['r', 'KeyR'], 32: [' ', 'Space'], 67: ['c', 'KeyC'] };
  function fire(type, code) {
    var c = document.querySelector('canvas');
    var n = NAMES[code] || ['', ''];
    var e = new KeyboardEvent(type, { bubbles: true, cancelable: true, key: n[0], code: n[1] });
    Object.defineProperty(e, 'keyCode', { get: function () { return code; } });
    Object.defineProperty(e, 'which', { get: function () { return code; } });
    // the game listens for keys on its canvas, so focus it and send the key there
    if (c) { if (document.activeElement !== c) c.focus(); c.dispatchEvent(e); } else { document.dispatchEvent(e); }
  }
  keys.forEach(function (k) {
    var b = document.createElement('div'); b.className = 'b'; b.textContent = k[0]; b.style.whiteSpace = 'pre'; b.style.cssText = k[2];
    function down(ev) { ev.preventDefault(); ev.stopPropagation(); b.classList.add('on'); fire('keydown', k[1]); }
    function up(ev) { ev.preventDefault(); ev.stopPropagation(); b.classList.remove('on'); fire('keyup', k[1]); }
    b.addEventListener('pointerdown', down); b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
    wrap.appendChild(b);
  });
  document.body.appendChild(wrap);
  var t = document.createElement('div'); t.id = 'tc-toggle'; t.textContent = '⚙'; document.body.appendChild(t);
  t.addEventListener('pointerdown', function (ev) { ev.preventDefault(); wrap.style.display = wrap.style.display === 'none' ? '' : 'none'; });
})();
