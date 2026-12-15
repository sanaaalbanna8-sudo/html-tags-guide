/* بطاقات الحفظ
   All rights reserved, سناء البنا (Sana Al-Banna) */
(function () {
  var G = window.GUIDE;
  var selCat = document.getElementById('f-cat'), onlyNew = document.getElementById('f-new');
  var area = document.getElementById('area'), counter = document.getElementById('counter');
  var mode = 'tag', deck = [], total = 0, flipped = false;

  selCat.innerHTML = '<option value="all">كل الأقسام</option>' + G.cats.map(function (c) { return '<option value="' + c.id + '">' + c.ar + '</option>'; }).join('');

  function build() {
    var m = G.mastered();
    var pool = G.items.filter(function (i) {
      return (selCat.value === 'all' || i.cat === selCat.value) && (!onlyNew.checked || !m.has(i.id));
    });
    deck = G.shuffle(pool); total = deck.length; flipped = false; draw();
  }

  function draw() {
    if (!deck.length) {
      area.innerHTML = '<div class="done-box panel"><h2>' + (total ? 'أحسنتِ! أنهيتِ كل البطاقات 🎉' : 'لا توجد بطاقات في هذا الاختيار') + '</h2>' +
        '<p>' + (total ? 'جرّبي الآن الاختبار لتتأكدي من حفظك.' : 'غيّري القسم أو أوقفي خيار «ما لم أتقنه فقط».') + '</p>' +
        '<p><a class="btn" href="quiz.html">اختبري نفسك</a> <button class="btn ghost" id="again" type="button">إعادة البطاقات</button></p></div>';
      counter.textContent = '';
      var a = document.getElementById('again'); if (a) a.onclick = function () { onlyNew.checked = false; build(); };
      return;
    }
    var i = deck[0], c = G.cat(i.cat);
    var front, back;
    if (mode === 'tag') {
      front = '<div class="catlabel">' + c.ar + '</div><div class="big">' + G.esc(i.tag) + '</div><div class="hint">اضغطي لتري الاسم والمعنى</div>';
      back = '<h2>' + G.esc(i.ar) + '</h2><div class="en">' + G.esc(i.en) + '</div>' +
        '<p class="row"><b>نستخدمه</b> ' + G.esc(i.use) + '</p><p class="row"><b>متى؟</b> ' + G.esc(i.when) + '</p>';
    } else {
      front = '<div class="catlabel">' + c.ar + '</div><h2>' + G.esc(i.ar) + '</h2><p class="row"><b>نستخدمه</b> ' + G.esc(i.use) + '</p><div class="hint">ما اسمه بالإنجليزية؟ اضغطي لتري</div>';
      back = '<div class="big">' + G.esc(i.tag) + '</div><div class="en">' + G.esc(i.en) + '</div><p class="row">' + G.esc(i.what) + '</p>';
    }
    area.innerHTML = '<div class="flip' + (flipped ? ' on' : '') + '" id="flip" data-cat="' + i.cat + '" tabindex="0" role="button" aria-label="اقلبي البطاقة">' +
      '<div class="flip-inner"><div class="face front">' + front + '</div><div class="face back">' + back + '</div></div></div>' +
      '<div class="flash-actions"><button class="btn warn" id="again-later" type="button">راجعها لاحقاً</button>' +
      '<button class="btn ok" id="known" type="button">عرفتها ✓</button></div>' +
      '<div class="kbd"><kbd>Space</kbd> قلب · <kbd>→</kbd> عرفتها · <kbd>←</kbd> لاحقاً</div>';
    counter.textContent = 'المتبقي ' + deck.length + ' من ' + total;
    var f = document.getElementById('flip');
    f.onclick = flip; f.onkeydown = function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
    document.getElementById('known').onclick = known;
    document.getElementById('again-later').onclick = later;
  }
  function flip() { flipped = !flipped; document.getElementById('flip').classList.toggle('on', flipped); }
  function known() { var i = deck.shift(); G.setDone(i.id, true); flipped = false; draw(); }
  function later() { deck.push(deck.shift()); flipped = false; draw(); }

  document.addEventListener('keydown', function (e) {
    if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (!deck.length) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); known(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); later(); }
    if (e.key === ' ' && document.activeElement.id !== 'flip') { e.preventDefault(); flip(); }
  });

  [].forEach.call(document.querySelectorAll('#f-mode button'), function (b) {
    b.addEventListener('click', function () {
      mode = b.dataset.m;
      [].forEach.call(document.querySelectorAll('#f-mode button'), function (x) { x.classList.toggle('on', x === b); });
      flipped = false; draw();
    });
  });
  selCat.onchange = build; onlyNew.onchange = build;
  document.getElementById('shuffle').onclick = build;
  build();
})();
