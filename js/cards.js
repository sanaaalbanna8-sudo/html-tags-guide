/* صفحة القسم: بطاقات الوسوم
   All rights reserved, سناء البنا (Sana Al-Banna) */
(function () {
  var G = window.GUIDE, catId = document.body.dataset.cat, cat = G.cat(catId);
  var items = G.inCat(catId), root = document.getElementById('cards');
  var idx = G.cats.indexOf(cat);

  /* رأس القسم */
  document.getElementById('cat-ar').textContent = cat.ar;
  document.getElementById('cat-en').textContent = cat.en;
  document.getElementById('cat-desc').textContent = cat.desc;
  document.getElementById('cat-spec').textContent = cat.spec;
  document.getElementById('cat-nav').innerHTML = G.cats.map(function (c) {
    return '<a data-cat="' + c.id + '" href="' + c.file + '"' + (c.id === catId ? ' aria-current="page"' : '') + '>' + c.ar + '</a>';
  }).join('');

  var toc = document.getElementById('toc');
  toc.innerHTML = items.map(function (i) {
    return '<a href="#' + i.id + '" data-toc="' + i.id + '">' + G.esc(i.tag) + '</a>';
  }).join('');

  function mock(m) {
    if (!m) return '';
    if (m.type === 'tab') {
      return '<div class="mock"><div class="mock-tab"><i></i>' + G.esc(m.text) + '</div><div class="mock-bar">www.petratours.example</div></div>';
    }
    return '<div class="mock"><div class="mock-serp"><div class="u">' + G.esc(m.url) + '</div><div class="t">' + G.esc(m.title) +
      '</div><div class="d">' + G.esc(m.desc) + '</div></div></div>';
  }

  function cardHtml(i) {
    var hasPreview = i.preview !== false;
    var tip = i.tip ? '<p class="tip"><b>نصيحة: </b>' + G.esc(i.tip) + '</p>' : '';
    var right = hasPreview
      ? '<div class="resultbox"><div class="bar">النتيجة كما تظهر في المتصفح</div><iframe title="نتيجة مثال ' + G.esc(i.tag) + '" loading="lazy" style="height:' + (i.h || 190) + 'px"></iframe></div>'
      : '';
    var see = !hasPreview && i.see
      ? '<div class="see"><b>أين نراه؟ </b>' + G.esc(i.see) + mock(i.mock) + '</div>' : '';
    return '<article class="card" id="' + i.id + '">' +
      '<div class="card-head"><span class="tagchip">' + G.esc(i.tag) + '</span>' +
      '<div class="names"><h3>' + G.esc(i.ar) + '</h3><div class="en">' + G.esc(i.en) + '</div></div>' +
      '<label class="done-toggle"><input type="checkbox" data-done="' + i.id + '"> أتقنتها</label></div>' +
      '<p class="use-line">نستخدمه <span>' + G.esc(i.use) + '</span></p>' +
      '<div class="info">' +
      '<section><h4>ما هو؟</h4><p>' + G.esc(i.what) + '</p></section>' +
      '<section><h4>ما الفائدة منه؟</h4><p>' + G.esc(i.benefit) + '</p></section>' +
      '<section><h4>متى نضعه في موقعنا؟</h4><p>' + G.esc(i.when) + '</p></section></div>' +
      '<div class="demo' + (hasPreview ? '' : ' single') + '">' +
      '<div class="codebox"><div class="codebar"><span>مثال</span><span class="sp"></span>' +
      (hasPreview ? '<button type="button" data-edit="' + i.id + '">جرّب وعدّل ✎</button>' : '') +
      '<button type="button" data-copy="' + i.id + '">نسخ</button></div>' +
      '<pre class="code" dir="ltr"><code>' + G.highlight(i.code) + '</code></pre></div>' + right + '</div>' +
      see + tip + '</article>';
  }

  root.innerHTML = items.map(cardHtml).join('');

  /* إطار المعاينة: يحمّل عند ظهور البطاقة على الشاشة */
  function render(card, item, code) {
    var f = card.querySelector('iframe'); if (!f) return;
    var sb = 'allow-scripts' + (item.forms ? ' allow-forms' : '');
    f.setAttribute('sandbox', sb);
    f.srcdoc = G.previewDoc(code, cat);
  }
  var cards = Array.prototype.slice.call(root.querySelectorAll('.card'));
  var byId = {}; items.forEach(function (i) { byId[i.id] = i; });
  function loadAll() { cards.forEach(function (c) { var i = byId[c.id]; if (i.preview !== false && !c.dataset.loaded) { c.dataset.loaded = 1; render(c, i, i.code); } }); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          var c = e.target, i = byId[c.id];
          if (i.preview !== false && !c.dataset.loaded) { c.dataset.loaded = 1; render(c, i, i.code); }
          io.unobserve(c);
        }
      });
    }, { rootMargin: '400px' });
    cards.forEach(function (c) { io.observe(c); });
  } else { loadAll(); }

  /* الأزرار: نسخ + تجربة */
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.copy) {
      var ta = b.closest('.codebox').querySelector('textarea');
      G.copy(ta ? ta.value : byId[b.dataset.copy].code, b);
    }
    if (b.dataset.edit) toggleEdit(b, byId[b.dataset.edit]);
  });

  function toggleEdit(btn, item) {
    var card = btn.closest('.card'), box = card.querySelector('.codebox');
    var ta = box.querySelector('textarea');
    if (!ta) {
      ta = document.createElement('textarea');
      ta.value = item.code; ta.spellcheck = false; ta.setAttribute('dir', 'ltr');
      ta.setAttribute('aria-label', 'عدّل الكود وشاهد النتيجة');
      box.querySelector('pre').hidden = true; box.appendChild(ta);
      var t; ta.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { render(card, item, ta.value); }, 250); });
      btn.textContent = 'إعادة الكود الأصلي ↺';
      ta.focus();
    } else {
      ta.remove(); box.querySelector('pre').hidden = false; btn.textContent = 'جرّب وعدّل ✎';
      render(card, item, item.code);
    }
  }

  /* أتقنتها + التقدّم */
  var bar = document.getElementById('prog-bar'), txt = document.getElementById('prog-text');
  function refresh() {
    var p = G.progress(items); bar.style.width = p.pct + '%';
    txt.textContent = 'أتقنتِ ' + p.done + ' من ' + p.total;
    var m = G.mastered();
    items.forEach(function (i) { var a = toc.querySelector('[data-toc="' + i.id + '"]'); if (a) a.classList.toggle('done', m.has(i.id)); });
  }
  var m0 = G.mastered();
  root.querySelectorAll('[data-done]').forEach(function (c) {
    c.checked = m0.has(c.dataset.done);
    c.addEventListener('change', function () { G.setDone(c.dataset.done, c.checked); refresh(); });
  });
  refresh();

  /* البحث داخل القسم */
  var q = document.getElementById('q'), empty = document.getElementById('empty');
  q.addEventListener('input', function () {
    var s = q.value.trim().toLowerCase(), shown = 0;
    cards.forEach(function (c) {
      var i = byId[c.id];
      var hay = (i.tag + ' ' + i.ar + ' ' + i.en + ' ' + i.use + ' ' + i.what).toLowerCase();
      var ok = !s || hay.indexOf(s) > -1; c.hidden = !ok; if (ok) shown++;
    });
    empty.hidden = shown > 0;
  });

  /* السابق / التالي */
  var prev = G.cats[idx - 1], next = G.cats[idx + 1];
  document.getElementById('pager').innerHTML =
    (prev ? '<a class="btn ghost" href="' + prev.file + '">→ ' + prev.ar + '</a>' : '<span></span>') +
    (next ? '<a class="btn" href="' + next.file + '">' + next.ar + ' ←</a>' : '<a class="btn" href="quiz.html">اختبر نفسك ←</a>');
})();
