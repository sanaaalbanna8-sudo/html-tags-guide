/* الاختبار
   All rights reserved, سناء البنا (Sana Al-Banna) */
(function () {
  var G = window.GUIDE;
  var setup = document.getElementById('setup'), play = document.getElementById('play'), end = document.getElementById('end');
  var selCat = document.getElementById('q-cat'), selN = document.getElementById('q-n');
  selCat.innerHTML = '<option value="all">كل الأقسام</option>' + G.cats.map(function (c) { return '<option value="' + c.id + '">' + c.ar + '</option>'; }).join('');
  document.getElementById('best').textContent = G.bestScore() ? 'أفضل نتيجة لك: ' + G.bestScore() + '%' : '';

  var qs = [], pos = 0, score = 0, wrong = [];

  function pick(correct, count, keyFn) {
    var kind = G.cat(correct.cat).kind;
    var same = G.shuffle(G.items.filter(function (i) { return i !== correct && i.cat === correct.cat; }));
    var other = G.shuffle(G.items.filter(function (i) { return i !== correct && i.cat !== correct.cat && G.cat(i.cat).kind === kind; }));
    var out = [], seen = {}; seen[keyFn(correct)] = 1;
    same.concat(other).forEach(function (i) {
      var k = keyFn(i); if (out.length < count && !seen[k]) { seen[k] = 1; out.push(i); }
    });
    return out;
  }

  function make(item) {
    var type = Math.random() < 0.6 ? 'use' : 'name';
    var key = type === 'use' ? function (i) { return i.tag; } : function (i) { return i.ar; };
    var opts = G.shuffle(pick(item, 3, key).concat([item]));
    return { item: item, type: type, opts: opts };
  }

  function start(onlyWrong) {
    var pool = onlyWrong ? wrong.slice() : G.items.filter(function (i) { return selCat.value === 'all' || i.cat === selCat.value; });
    var n = onlyWrong ? pool.length : Math.min(+selN.value, pool.length);
    qs = G.shuffle(pool).slice(0, n).map(make); pos = 0; score = 0; wrong = [];
    setup.hidden = true; end.hidden = true; play.hidden = false; show();
  }

  function show() {
    var q = qs[pos], i = q.item, noun = G.noun(i);
    var prompt = q.type === 'use'
      ? 'أي ' + noun + ' ' + (noun === 'وسم' ? 'نستخدمه' : 'نستخدمها') + ' <span style="color:var(--brand)">' + G.esc(i.use) + '</span>؟'
      : 'ما الاسم العربي لـ <span class="tagchip" data-cat="' + i.cat + '">' + G.esc(i.tag) + '</span> ؟';
    play.innerHTML = '<div class="panel quiz-card" style="margin:0"><div class="q-top"><span>السؤال ' + (pos + 1) + ' من ' + qs.length + '</span><span>النقاط: ' + score + '</span></div>' +
      '<div class="meter" style="--c:var(--brand)"><i style="width:' + (100 * pos / qs.length) + '%"></i></div>' +
      '<div class="q-text">' + prompt + '</div><div class="opts">' +
      q.opts.map(function (o, k) {
        return q.type === 'use'
          ? '<button type="button" class="opt tagopt" data-k="' + k + '">' + G.esc(o.tag) + '</button>'
          : '<button type="button" class="opt" data-k="' + k + '">' + G.esc(o.ar) + '</button>';
      }).join('') + '</div><div id="fb"></div></div>';
    [].forEach.call(play.querySelectorAll('.opt'), function (b) { b.onclick = function () { answer(+b.dataset.k); }; });
  }

  function answer(k) {
    var q = qs[pos], i = q.item, ok = q.opts[k] === i;
    if (ok) score++; else wrong.push(i);
    [].forEach.call(play.querySelectorAll('.opt'), function (b, idx) {
      b.disabled = true;
      if (q.opts[idx] === i) b.classList.add('right'); else if (idx === k) b.classList.add('wrong');
    });
    var last = pos === qs.length - 1;
    document.getElementById('fb').innerHTML = '<div class="explain"><b>' + (ok ? 'صحيح! ' : 'ليست هذه الإجابة. ') + '</b>' +
      '<span class="tagchip" data-cat="' + i.cat + '" style="font-size:15px">' + G.esc(i.tag) + '</span> ← <b>' + G.esc(i.ar) + '</b> (' + G.esc(i.en) + ')<br>' +
      G.esc(i.when) + ' <a href="' + G.catHref(i) + '">افتحي البطاقة</a></div>' +
      '<p style="margin-top:14px"><button type="button" class="btn" id="next">' + (last ? 'عرض النتيجة' : 'السؤال التالي ←') + '</button></p>';
    var nx = document.getElementById('next'); nx.focus();
    nx.onclick = function () { if (last) finish(); else { pos++; show(); } };
  }

  function finish() {
    var pct = Math.round(100 * score / qs.length);
    if (pct > G.bestScore()) G.saveBest(pct);
    play.hidden = true; end.hidden = false;
    var msg = pct === 100 ? 'ممتاز! علامة كاملة 🎉' : pct >= 80 ? 'عمل رائع، أنتِ قريبة جداً' : pct >= 50 ? 'بداية جيدة، راجعي الأخطاء وأعيدي المحاولة' : 'لا بأس، ارجعي إلى البطاقات ثم جرّبي ثانية';
    end.innerHTML = '<div class="panel quiz-card" style="margin:0"><div class="score">' + pct + '%</div><p style="text-align:center;font-weight:700">' + score + ' من ' + qs.length + ' — ' + msg + '</p>' +
      (wrong.length ? '<h3>راجعي هذه:</h3><ul class="wrong-list">' + wrong.map(function (i) {
        return '<li><span class="tagchip" data-cat="' + i.cat + '">' + G.esc(i.tag) + '</span><b>' + G.esc(i.ar) + '</b><a href="' + G.catHref(i) + '">البطاقة</a></li>';
      }).join('') + '</ul>' : '') +
      '<p style="text-align:center;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' +
      (wrong.length ? '<button class="btn warn" id="retry" type="button">أعيدي الأسئلة الخاطئة</button>' : '') +
      '<button class="btn" id="restart" type="button">اختبار جديد</button></p></div>';
    var r = document.getElementById('retry'); if (r) r.onclick = function () { start(true); };
    document.getElementById('restart').onclick = function () { end.hidden = true; setup.hidden = false; document.getElementById('best').textContent = 'أفضل نتيجة لك: ' + G.bestScore() + '%'; };
  }

  document.getElementById('start').onclick = function () { start(false); };
})();
