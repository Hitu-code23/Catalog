/* The cookie notice. Only visitors in Europe load this file (see the Analytics code in each page).
   See it yourself from anywhere: add ?cookies=show to the address. */
(function () {
  var d = document, w = window, C = w.vlCookies, base = '/assets/velorien/cookies/', ar = /^ar/i.test(d.documentElement.lang), box = null, back = null;
  if (!C) return;
  var t = ar ? {
    name: 'ملفات تعريف الارتباط', title: 'هل تسمح بملفات تعريف الارتباط؟', text: 'تساعد Google Analytics على احتساب زيارتك، لنعرف أي الصفحات تفيد الزوار. لا تعمل إلا إذا وافقت.',
    no: 'لا، شكرًا', yes: 'موافق', more: 'التفاصيل', link: 'ملفات تعريف الارتباط',
    info: 'يحتسب Google Analytics الزيارات والصفحات المفتوحة والنقر على واتساب، وتعالج Google هذه البيانات نيابةً عنا. تبقى ملفات تعريف الارتباط في متصفحك مدة تصل إلى سنتين، ولا نستخدمها للإعلانات. يمكنك تغيير اختيارك في أي وقت من أسفل الصفحة.', priv: 'اقرأ صفحة الخصوصية', url: '/ar/privacy/'
  } : {
    name: 'Cookies', title: 'Would you like a cookie?', text: 'It lets Google Analytics count your visit, so we know which pages help people. It stays off unless you accept.',
    no: 'No thanks', yes: 'Accept', more: 'Details', link: 'Cookie choice',
    info: 'Google Analytics counts visits, pages opened and WhatsApp taps, and Google handles that data for us. Its cookies stay in your browser for up to 2 years. We don’t use them for ads. You can change your choice any time at the bottom of the page.', priv: 'Read our privacy page', url: '/privacy/'
  };
  var css = d.createElement('style');
  css.textContent = '@font-face{font-family:"Velorien Sign";src:url(' + base + 'title.woff2) format("woff2");font-display:swap}' +
    '#vl-ck{position:fixed;z-index:108;left:24px;bottom:max(24px,env(safe-area-inset-bottom));width:408px;max-width:calc(100vw - 24px);box-sizing:border-box;color:#fff6dc;font:400 16px/1.45 Kanit,system-ui,sans-serif;letter-spacing:0;text-align:start;animation:vl-ck-in .7s cubic-bezier(.2,1.25,.35,1) both}' +
    '#vl-ck[dir=rtl]{font-family:"IBM Plex Sans Arabic",Kanit,system-ui,sans-serif;line-height:1.6}' +
    '#vl-ck *{box-sizing:border-box;margin:0}' +
    '#vl-ck .b{position:relative;max-height:calc(100vh - 170px);max-height:calc(100dvh - 170px);overflow:auto;padding:24px;border-radius:16px;background:repeating-linear-gradient(90deg,rgba(10,30,28,.34) 0 2px,transparent 2px 20%),linear-gradient(#2f6b64,#245650);box-shadow:inset 0 0 0 7px #245650,inset 0 0 0 9px #e8cd86,0 18px 50px rgba(8,4,28,.5)}' +
    '#vl-ck h2{font:400 25px/1.2 "Velorien Sign",Georgia,serif;letter-spacing:0;color:#ffe3a0;text-shadow:2px 2px 0 #16302d;padding-inline-end:92px;text-transform:none;text-wrap:balance}' +
    '#vl-ck[dir=rtl] h2{font:600 22px/1.4 "IBM Plex Sans Arabic",Kanit,sans-serif}' +
    '#vl-ck p{margin-top:10px;color:#fff6dc;font-size:16px;max-width:none}' +
    '#vl-ck img{position:absolute;z-index:1;inset-inline-end:14px;bottom:calc(100% - 62px);width:118px;height:auto;pointer-events:none;filter:drop-shadow(0 1px 2px rgba(44,20,110,.55));animation:vl-ck-up .6s .45s cubic-bezier(.2,1.5,.4,1) both}' +
    '#vl-ck .r{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}' +
    '#vl-ck .r button{appearance:none;min-height:48px;padding:8px 14px;border:0;border-radius:12px;background:#fff1cf;color:#17332f;font-family:inherit;font-weight:600;font-size:17px;line-height:1.2;letter-spacing:0;text-transform:none;cursor:pointer;box-shadow:0 3px 0 #b99a55;transition:transform .15s,box-shadow .15s,background .15s}' +
    '#vl-ck .r button:hover{background:#fff}#vl-ck .r button:active{transform:translateY(3px);box-shadow:0 0 0 #b99a55}' +
    '#vl-ck summary{display:inline-flex;align-items:center;min-height:32px;margin-top:10px;color:#ffe3a0;font-size:15px;text-decoration:underline;text-underline-offset:3px;cursor:pointer;list-style:none}#vl-ck summary::-webkit-details-marker{display:none}' +
    '#vl-ck details p{margin-top:4px;font-size:15px}#vl-ck a{color:#ffe3a0;text-decoration:underline;overflow-wrap:anywhere}' +
    '#vl-ck :focus-visible{outline:3px solid #fff;outline-offset:3px}' +
    '#vl-ck.out{opacity:0;transform:translateY(24px);transition:.25s ease-in;pointer-events:none}' +
    '.vl-ck-link{appearance:none;background:none;border:0;padding:0;min-height:32px;cursor:pointer;font:inherit;font-size:13px;color:inherit;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}' +
    '@media(max-width:560px){#vl-ck{left:12px;right:12px;bottom:max(12px,env(safe-area-inset-bottom));width:auto;max-width:none}#vl-ck .b{padding:20px}#vl-ck h2{font-size:23px;padding-inline-end:88px}#vl-ck img{width:106px;bottom:calc(100% - 54px)}.vf-bar-end{flex-wrap:wrap}}' +
    '@keyframes vl-ck-in{from{opacity:0;transform:translateY(60px)}}@keyframes vl-ck-up{from{opacity:0;transform:translateY(46px) scale(.8)}}' +
    '@media(prefers-reduced-motion:reduce){#vl-ck,#vl-ck img{animation:none}}@media print{#vl-ck{display:none}}';
  d.head.appendChild(css);

  function choose(yes) {
    C.save(yes);
    var b = box; box = null;
    if (b) { b.classList.add('out'); setTimeout(function () { b.remove(); }, 300); }
    if (back) { back.focus(); back = null; }
    w.vlAsk = false;
    d.dispatchEvent(new Event('vl-cookies')); /* on the homepage, Velo comes out now */
  }
  function show() {
    if (box) return;
    box = d.createElement('section');
    box.id = 'vl-ck'; box.dir = ar ? 'rtl' : 'ltr'; box.lang = ar ? 'ar' : 'en';
    box.setAttribute('role', 'region'); box.setAttribute('aria-label', t.name);
    box.innerHTML = '<div class="b"><h2>' + t.title + '</h2><p>' + t.text + '</p><div class="r"><button type="button">' + t.no + '</button><button type="button">' + t.yes + '</button></div>' +
      '<details><summary>' + t.more + '</summary><p>' + t.info + ' <a href="' + t.url + '">' + t.priv + '</a></p></details></div>' +
      '<img src="' + base + 'velo-cookie.webp?v=1" width="400" height="446" alt="">';
    var b = box.querySelectorAll('.r button');
    b[0].addEventListener('click', function () { choose(false); });
    b[1].addEventListener('click', function () { choose(true); });
    d.body.appendChild(box);
  }
  /* the link at the bottom of every page, to change the choice later */
  var bar = d.querySelector('.vf-bar-end');
  if (bar) {
    var l = d.createElement('button'); l.type = 'button'; l.className = 'vl-ck-link'; l.textContent = t.link;
    l.addEventListener('click', function () { back = l; show(); box.querySelector('.r button').focus(); });
    bar.insertBefore(l, bar.firstChild);
  }
  if (w.vlAsk) {
    var h = d.documentElement;
    if (!h.classList.contains('vl-intro-on')) show();
    else { var o = new MutationObserver(function () { if (!h.classList.contains('vl-intro-on')) { o.disconnect(); show(); } }); o.observe(h, { attributes: true, attributeFilter: ['class'] }); }
  }
})();
