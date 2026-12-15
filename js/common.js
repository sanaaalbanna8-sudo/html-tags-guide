/* أدوات مشتركة: التخزين، تلوين الكود، بناء صفحة المعاينة
   All rights reserved, سناء البنا (Sana Al-Banna) */
(function () {
  var G = window.GUIDE;

  G.cat = function (id) { return G.cats.filter(function (c) { return c.id === id; })[0]; };
  G.get = function (id) { return G.items.filter(function (i) { return i.id === id; })[0]; };
  G.inCat = function (id) { return G.items.filter(function (i) { return i.cat === id; }); };
  G.esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  G.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  /* ---------- التخزين (يحفظ ما أتقنته الطالبة في متصفحها) ---------- */
  var KEY = 'htmlguide.mastered.v1', mem = [];
  G.mastered = function () {
    try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { return new Set(mem); }
  };
  G.saveMastered = function (set) {
    mem = Array.from(set);
    try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* التخزين غير متاح */ }
  };
  G.setDone = function (id, on) {
    var s = G.mastered(); if (on) s.add(id); else s.delete(id); G.saveMastered(s);
  };
  var BKEY = 'htmlguide.quizbest.v1';
  G.bestScore = function () { try { return +localStorage.getItem(BKEY) || 0; } catch (e) { return 0; } };
  G.saveBest = function (n) { try { localStorage.setItem(BKEY, String(n)); } catch (e) { } };

  /* ---------- تلوين الكود ---------- */
  G.resolve = function (name, raw) {
    name = name.toLowerCase();
    var id = name;
    if (name === '!doctype') id = 'doctype';
    else if (/^h[1-6]$/.test(name)) id = 'headings';
    else if (name === 'meta') {
      id = /charset/i.test(raw) ? 'meta-charset' : /viewport/i.test(raw) ? 'meta-viewport' : /description/i.test(raw) ? 'meta-description' : null;
    } else if (name === 'input') {
      id = /type="radio"/i.test(raw) ? 'input-radio' : /type="checkbox"/i.test(raw) ? 'input-checkbox' : 'input-text';
    } else if (name === 'a') id = /href="#/.test(raw) ? 'a-anchor' : 'a';
    else if (name === 'map' || name === 'area') id = 'map-area';
    return id && G.get(id) ? id : null;
  };

  function tokenize(t, link) {
    if (t.indexOf('<!--') === 0) return '<span class="tk-c">' + G.esc(t) + '</span>';
    var m = /^<(\/?)(!?[a-zA-Z0-9]+)([\s\S]*?)(\/?)>$/.exec(t);
    if (!m) return G.esc(t);
    var slash = m[1], name = m[2], attrs = m[3], self = m[4], a = '', last = 0, x;
    var r = /([^\s=\/]+)(=)?("[^"]*"|'[^']*'|[^\s"'>\/]+)?/g;
    while ((x = r.exec(attrs))) {
      a += G.esc(attrs.slice(last, x.index));
      a += '<span class="tk-a">' + G.esc(x[1]) + '</span>';
      if (x[2]) a += '<span class="tk-p">=</span>';
      if (x[3]) a += '<span class="tk-s">' + G.esc(x[3]) + '</span>';
      last = x.index + x[0].length;
    }
    a += G.esc(attrs.slice(last));
    var tid = link ? G.resolve(name, t) : null;
    var nm = tid
      ? '<span class="tk-t tk-link" tabindex="0" role="button" data-id="' + tid + '">' + G.esc(name) + '</span>'
      : '<span class="tk-t">' + G.esc(name) + '</span>';
    return '<span class="tk-b">&lt;' + slash + '</span>' + nm + a + '<span class="tk-b">' + self + '&gt;</span>';
  }
  G.highlight = function (code, link) {
    var re = /<!--[\s\S]*?-->|<\/?[a-zA-Z!][^>]*>/g, out = '', last = 0, m;
    while ((m = re.exec(code))) {
      out += G.esc(code.slice(last, m.index)) + tokenize(m[0], link);
      last = m.index + m[0].length;
    }
    return out + G.esc(code.slice(last));
  };

  /* ---------- صور الأمثلة (SVG مدمجة) ---------- */
  function uri(svg) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }
  var petra = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'>" +
    "<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#f4a76a'/><stop offset='1' stop-color='#fbe6c8'/></linearGradient></defs>" +
    "<rect width='300' height='200' fill='url(#g)'/><circle cx='238' cy='52' r='22' fill='#fff3d1'/>" +
    "<path d='M0 150 L55 92 L105 130 L168 66 L238 132 L300 98 V200 H0Z' fill='#cf7a45'/>" +
    "<path d='M0 178 L72 138 L130 168 L205 122 L300 172 V200 H0Z' fill='#a85a31'/>" +
    "<rect x='118' y='96' width='64' height='84' rx='3' fill='#c46c3c' stroke='#7c3a1d' stroke-width='2'/>" +
    "<rect x='130' y='108' width='8' height='60' fill='#e6a078'/><rect x='162' y='108' width='8' height='60' fill='#e6a078'/>" +
    "<rect x='141' y='128' width='18' height='52' rx='9' fill='#5a2a14'/></svg>";
  var map = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 160'>" +
    "<rect width='300' height='160' fill='#f7ecd6'/>" +
    "<rect x='20' y='60' width='100' height='90' rx='6' fill='#e4a46b' stroke='#9a5628' stroke-width='2'/>" +
    "<circle cx='230' cy='45' r='30' fill='#7fc4d9' stroke='#2d7d94' stroke-width='2'/>" +
    "<text x='70' y='110' font-family='Arial' font-size='18' font-weight='bold' text-anchor='middle' fill='#5a2a14'>Petra</text>" +
    "<text x='230' y='51' font-family='Arial' font-size='16' font-weight='bold' text-anchor='middle' fill='#0b3c4b'>Aqaba</text></svg>";
  G.assets = { 'images/petra.jpg': uri(petra), 'images/map.png': uri(map) };

  /* ---------- صفحة المعاينة داخل iframe ---------- */
  var BOX_TAGS = ['header', 'nav', 'main', 'section', 'article', 'aside', 'footer', 'div', 'span'];
  var boxCss = BOX_TAGS.map(function (t) {
    var inline = t === 'span';
    return t + '{border:2px dashed #0f766e;background:rgba(15,118,110,.06);padding:' + (inline ? '0 4px' : '6px 10px') + ';margin:' + (inline ? '0' : '6px 0') + ';' + (inline ? '' : 'display:block;') + '}' +
      t + '::before{content:"<' + t + '>";display:' + (inline ? 'inline' : 'block') + ';font:700 11px ui-monospace,Consolas,monospace;color:#0f766e;margin:' + (inline ? '0 4px 0 0' : '0 0 2px') + '}';
  }).join('');
  var base = 'body{margin:12px;font:15px/1.6 "Segoe UI",system-ui,Arial,sans-serif;color:#1c2430;background:#fff}img{max-width:100%}';
  G.previewDoc = function (code, cat) {
    var c = code;
    Object.keys(G.assets).forEach(function (k) { c = c.split(k).join(G.assets[k]); });
    if (/^\s*(<!doctype|<html)/i.test(c)) return c;
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
      base + (cat && cat.boxes ? boxCss : '') + '</style></head><body>' + c + '</body></html>';
  };

  G.copy = function (text, btn, done) {
    function ok() { if (!btn) return; var old = btn.textContent; btn.textContent = done || 'تم النسخ ✓'; setTimeout(function () { btn.textContent = old; }, 1400); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(ok, fallback); } else { fallback(); }
    function fallback() {
      var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) { } t.remove();
    }
  };

  G.noun = function (item) { return G.cat(item.cat).kind === 'attr' ? 'خاصية' : 'وسم'; };
  G.catHref = function (item) { return G.cat(item.cat).file + '#' + item.id; };

  /* ---------- حلقة التقدّم ---------- */
  G.progress = function (items) {
    var m = G.mastered(), n = items.filter(function (i) { return m.has(i.id); }).length;
    return { done: n, total: items.length, pct: items.length ? Math.round(100 * n / items.length) : 0 };
  };
})();
