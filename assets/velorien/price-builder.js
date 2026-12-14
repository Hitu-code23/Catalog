/* VELORIEN — price builder. Reads every price from the page (data-price), adds them up live
   and turns the visitor's choices into a ready WhatsApp message to the studio. */
(function () {
  var root = document.getElementById('pbx');
  if (!root) return;

  var WA = '971557858540';
  var MAX_PAGES = 20;
  var $ = function (s) { return root.querySelector(s); };
  var $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var aed = function (n) { return 'AED ' + Number(n).toLocaleString('en-US'); };

  var plans = $$('input[name="pbx-plan"]');
  var chat = $('#pbxChat');
  var care = $('#pbxCare');
  var extras = $$('input[data-pbx="once"]');
  var pagesOut = $('#pbxPages');
  var pagesBox = $('[data-pbx-pages]');
  var pagePrice = Number(pagesBox.getAttribute('data-price')) || 0;
  var minus = $('[data-pbx-step="-1"]');
  var plus = $('[data-pbx-step="1"]');
  var biz = $('#pbxBiz');
  var linesEl = $('#pbxLines');
  var totalEl = $('#pbxTotal');
  var monthlyEl = $('#pbxMonthly');
  var daysEl = $('#pbxDays');
  var send = $('#pbxSend');
  var chatPriceEl = $('#pbxChatPrice');
  var pages = 0;
  var lastTotal = null;

  function plan() {
    for (var i = 0; i < plans.length; i++) if (plans[i].checked) return plans[i];
    return plans[0];
  }

  function calc() {
    var p = plan();
    var premium = p.value === 'premium';
    var once = [];
    var month = [];
    once.push({ name: p.getAttribute('data-name'), price: Number(p.getAttribute('data-price')) });
    if (pages > 0) once.push({ name: 'Extra pages × ' + pages, msg: 'Extra pages', price: pages * pagePrice, note: pages + ' x ' + aed(pagePrice) });

    if (chat.checked) {
      var setup = Number(chat.getAttribute('data-price'));
      once.push({ name: 'AI Chat Assistant set-up', price: premium ? 0 : setup, free: premium });
      month.push({ name: 'AI chat running costs', price: Number(chat.getAttribute(care.checked ? 'data-month-care' : 'data-month')) });
    }
    extras.forEach(function (x) {
      if (x.checked && x !== chat) once.push({ name: x.getAttribute('data-name'), price: Number(x.getAttribute('data-price')) });
    });
    if (care.checked) month.unshift({ name: care.getAttribute('data-name'), price: Number(care.getAttribute('data-price')) });

    var total = once.reduce(function (s, l) { return s + l.price; }, 0);
    var monthly = month.reduce(function (s, l) { return s + l.price; }, 0);
    return { plan: p, premium: premium, once: once, month: month, total: total, monthly: monthly, days: p.getAttribute('data-days') };
  }

  function message(r) {
    var m = ['Hi Velorien, I built my website price on your site.', ''];
    var b = (biz.value || '').trim();
    if (b) m.push('Business: ' + b);
    r.once.forEach(function (l, i) {
      var val = l.free ? 'included with Premium' : (l.note ? l.note + ' = ' + aed(l.price) : aed(l.price));
      m.push(i === 0 ? 'Plan: ' + l.name + ' (' + val + ')' : (l.msg || l.name) + ': ' + val);
    });
    r.month.forEach(function (l) { m.push(l.name + ': ' + aed(l.price) + '/month'); });
    m.push('');
    m.push('One-off total: ' + aed(r.total));
    if (r.monthly) m.push('Monthly after launch: ' + aed(r.monthly));
    m.push('Delivery: ' + r.days);
    m.push('');
    m.push('Can you confirm and send me the written quote?');
    return m.join('\n');
  }

  function li(name, val, mo) {
    var el = document.createElement('li');
    if (mo) el.className = 'is-mo';
    var a = document.createElement('span'); a.textContent = name;
    var v = document.createElement('span'); v.textContent = val;
    el.appendChild(a); el.appendChild(v);
    return el;
  }

  function render() {
    var r = calc();

    // chat option label follows the plan and Website Care
    if (chatPriceEl) {
      var setup = aed(chat.getAttribute('data-price'));
      var mo = aed(chat.getAttribute(care.checked ? 'data-month-care' : 'data-month')) + '/month after';
      chatPriceEl.innerHTML = r.premium
        ? '<s>' + setup + '</s> <span class="pbx-free">Included</span><small>' + mo + '</small>'
        : setup + '<small>' + mo + '</small>';
    }

    linesEl.textContent = '';
    r.once.forEach(function (l) { linesEl.appendChild(li(l.name, l.free ? 'Included' : aed(l.price))); });
    r.month.forEach(function (l) { linesEl.appendChild(li(l.name, aed(l.price) + '/mo', true)); });

    totalEl.textContent = Number(r.total).toLocaleString('en-US');
    if (lastTotal !== null && lastTotal !== r.total) {
      totalEl.parentNode.classList.remove('pbx-bump'); void totalEl.parentNode.offsetWidth; totalEl.parentNode.classList.add('pbx-bump');
    }
    lastTotal = r.total;

    monthlyEl.hidden = !r.monthly;
    monthlyEl.textContent = '+ ' + aed(r.monthly) + ' / month after launch';
    daysEl.textContent = r.days;

    pagesOut.value = pages; pagesOut.textContent = pages;
    minus.disabled = pages <= 0; plus.disabled = pages >= MAX_PAGES;

    send.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(message(r));
    return r;
  }

  root.addEventListener('change', render);
  biz.addEventListener('input', render);
  [minus, plus].forEach(function (btn) {
    btn.addEventListener('click', function () {
      pages = Math.max(0, Math.min(MAX_PAGES, pages + Number(btn.getAttribute('data-pbx-step'))));
      render();
    });
  });
  send.addEventListener('click', function () {
    var r = render();
    if (window.hbvTrack) window.hbvTrack('price_builder_send', { plan: r.plan.value, value: r.total, monthly: r.monthly, currency: 'AED' });
  });

  // ?plan=starter|professional|premium preselects a plan (handy for links from other pages)
  try {
    var want = new URLSearchParams(location.search).get('plan');
    plans.forEach(function (p) { if (p.value === want) p.checked = true; });
  } catch (e) {}

  root.classList.add('is-ready');
  render();

  // phone: the builder's price bar takes the place of the floating WhatsApp bar while it's on screen
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { document.documentElement.classList.toggle('pbx-on', e.isIntersecting); });
    }, { rootMargin: '0px 0px -40px 0px' }).observe(root);
  }
})();
