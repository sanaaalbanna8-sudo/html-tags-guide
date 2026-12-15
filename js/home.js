/* الصفحة الرئيسية
   All rights reserved, سناء البنا (Sana Al-Banna) */
(function () {
  var G = window.GUIDE;

  /* حلقة التقدم العامة */
  function ring() {
    var p = G.progress(G.items), C = 2 * Math.PI * 60;
    var fg = document.getElementById('ring-fg');
    fg.style.strokeDasharray = C; fg.style.strokeDashoffset = C * (1 - p.pct / 100);
    document.getElementById('ring-num').textContent = p.pct + '%';
    document.getElementById('ring-txt').textContent = 'أتقنتِ ' + p.done + ' من ' + p.total + ' وسماً وخاصية';
  }

  /* بطاقات الأقسام */
  var grid = document.getElementById('cats'), m = G.mastered();
  grid.innerHTML = G.cats.map(function (c) {
    var its = G.inCat(c.id), p = G.progress(its);
    var tags = its.slice(0, 6).map(function (i) { return '<code>' + G.esc(i.tag.replace(/<|>/g, '')) + '</code>'; }).join('');
    return '<a class="cat-card" data-cat="' + c.id + '" href="' + c.file + '"><h3>' + c.ar + '</h3><div class="en">' + c.en + ' · ' + its.length + (c.kind === 'attr' ? ' خاصية' : ' وسماً') + '</div>' +
      '<p>' + G.esc(c.desc) + '</p><div class="tags">' + tags + '</div><div class="meter" aria-hidden="true"><i style="width:' + p.pct + '%"></i></div>' +
      '<div class="meter-text">أتقنتِ ' + p.done + ' من ' + p.total + '</div></a>';
  }).join('');
  ring();

  /* بحث شامل */
  var q = document.getElementById('q'), res = document.getElementById('results');
  q.addEventListener('input', function () {
    var s = q.value.trim().toLowerCase();
    if (!s) { res.innerHTML = ''; return; }
    var hits = G.items.filter(function (i) {
      return (i.tag + ' ' + i.ar + ' ' + i.en + ' ' + i.use).toLowerCase().indexOf(s) > -1;
    }).slice(0, 12);
    res.innerHTML = hits.length ? hits.map(function (i) {
      return '<li><a data-cat="' + i.cat + '" href="' + G.catHref(i) + '"><span class="tagchip">' + G.esc(i.tag) + '</span><span><b>' + G.esc(i.ar) + '</b> <span class="en">' + G.esc(i.en) + '</span><br><span class="use">' + G.esc(i.use) + '</span></span></a></li>';
    }).join('') : '<li class="empty">لا توجد نتائج مطابقة. جرّب كلمة أخرى مثل: صورة، رابط، جدول.</li>';
  });

  /* درس تشريح الوسم */
  var notes = {
    open:  ['وسم الفتح (Opening tag)', 'يبدأ بـ < وينتهي بـ >. يقول للمتصفح: هنا يبدأ عنصر من هذا النوع. وبداخله اسم الوسم وخصائصه.'],
    name:  ['اسم الوسم (Tag name)', 'هو ما يحدد نوع العنصر. هنا a يعني «رابط» (anchor). نكتبه بأحرف إنجليزية صغيرة.'],
    attr:  ['الخاصية (Attribute)', 'إعداد إضافي نكتبه داخل وسم الفتح. هنا href تعني «عنوان الوجهة». كل خاصية لها اسم وقيمة.'],
    val:   ['قيمة الخاصية (Value)', 'تُكتب بعد علامة = وبين علامتي اقتباس. هنا القيمة tours.html هي الملف الذي سيذهب إليه الرابط.'],
    text:  ['المحتوى (Content)', 'هو ما يراه الزائر على الشاشة: نص أو صورة أو عناصر أخرى. هنا النص «See our tours» هو الظاهر ويمكن الضغط عليه.'],
    close: ['وسم الإغلاق (Closing tag)', 'يشبه وسم الفتح لكن فيه شرطة مائلة / قبل الاسم. يقول للمتصفح: انتهى العنصر. نسيانه من أكثر أخطاء المبتدئين!'],
    all:   ['العنصر كاملاً (Element)', 'وسم الفتح + المحتوى + وسم الإغلاق = عنصر HTML واحد. بعض الوسوم فارغة مثل <img> و<br> فليس لها محتوى ولا وسم إغلاق.']
  };
  var note = document.getElementById('anat-note');
  var spans = document.querySelectorAll('.anat [data-k]'), btns = document.querySelectorAll('.anat-legend button');
  function show(k) {
    var n = notes[k]; if (!n) return;
    note.innerHTML = '<b>' + n[0] + '</b><br>' + G.esc(n[1]);
    spans.forEach(function (s) { s.classList.toggle('on', s.dataset.k === k); });
    btns.forEach(function (b) { b.classList.toggle('on', b.dataset.k === k); });
  }
  [].forEach.call(spans, function (s) {
    s.addEventListener('mouseenter', function () { show(s.dataset.k); });
    s.addEventListener('click', function () { show(s.dataset.k); });
    s.addEventListener('focus', function () { show(s.dataset.k); });
  });
  [].forEach.call(btns, function (b) { b.addEventListener('click', function () { show(b.dataset.k); }); });
  show('all');
})();
