/* 首頁：考試倒數（要改日期或增減考試，只改下面的 EXAMS） */
(function () {
  var EXAMS = [
    { title: '距離學測 1/22 還有', start: '2027-01-22T09:00:00+08:00', end: '2027-01-24T18:00:00+08:00', cheer: '學測加油！' },
    { title: '距離國九會考 5/15 還有', start: '2027-05-15T08:30:00+08:00', end: '2027-05-16T18:00:00+08:00', cheer: '會考加油！' }
  ];
  var anchor = document.querySelector('.hero .hero-buttons');
  var list = EXAMS.filter(function (e) { return Date.now() < Date.parse(e.end); });
  if (!anchor || !list.length) return;
  var css = document.createElement('style');
  css.textContent = '#hkCount{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 22px;margin:0 auto 14px;color:#fff;text-align:center}' +
    '#hkCount section{width:230px;padding:0;margin:0;min-height:0}' +
    '#hkCount p{margin:0 0 5px;font-size:.78rem;font-weight:700;text-shadow:0 2px 8px rgba(0,0,0,.6)}' +
    '#hkCount div{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}' +
    '#hkCount span{background:rgba(8,8,20,.78);border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:3px 2px;font-size:.6rem;line-height:1.3}' +
    '#hkCount b{display:block;font-size:1.05rem;color:#ffd36a;font-variant-numeric:tabular-nums}';
  document.head.appendChild(css);
  var wrap = document.createElement('div');
  wrap.id = 'hkCount';
  anchor.parentNode.insertBefore(wrap, anchor);
  function two(v) { return v < 10 ? '0' + v : String(v); }
  var items = list.map(function (e) {
    var el = document.createElement('section');
    el.innerHTML = '<p>' + e.title + '</p><div><span><b></b>天</span><span><b></b>時</span><span><b></b>分</span><span><b></b>秒</span></div>';
    wrap.appendChild(el);
    return { e: e, title: el.querySelector('p'), n: el.querySelectorAll('b') };
  });
  function tick() {
    items.forEach(function (it) {
      var left = Math.max(0, Math.floor((Date.parse(it.e.start) - Date.now()) / 1000));
      if (!left) it.title.textContent = it.e.cheer;
      it.n[0].textContent = Math.floor(left / 86400);
      it.n[1].textContent = two(Math.floor(left % 86400 / 3600));
      it.n[2].textContent = two(Math.floor(left % 3600 / 60));
      it.n[3].textContent = two(left % 60);
    });
  }
  tick();
  setInterval(tick, 1000);
})();
/* hk-rotate: 一次顯示一場考試，每 5 秒自動切換，點一下也會換 */
(function () {
  var box = document.getElementById('hkCount');
  var s = box ? box.querySelectorAll('section') : [];
  if (s.length < 2) return;
  var i = 0, timer;
  function show(k) { i = k % s.length; for (var j = 0; j < s.length; j++) s[j].style.display = j === i ? '' : 'none'; }
  function run() { clearInterval(timer); timer = setInterval(function () { show(i + 1); }, 5000); }
  box.style.cursor = 'pointer';
  box.addEventListener('click', function () { show(i + 1); run(); });
  show(0);
  run();
})();
