/* الورقة المرجعية
   All rights reserved, سناء البنا (Sana Al-Banna) */
(function () {
  var G = window.GUIDE, tb = document.getElementById('cheat-body');
  var html = '';
  G.cats.forEach(function (c) {
    html += '<tr class="group" data-cat="' + c.id + '" data-grp="' + c.id + '"><th colspan="4">' + c.ar + ' <span class="en" style="display:inline;margin-inline-start:10px">' + c.en + '</span></th></tr>';
    G.inCat(c.id).forEach(function (i) {
      html += '<tr data-cat="' + c.id + '" data-row="' + c.id + '" data-s="' + G.esc((i.tag + ' ' + i.ar + ' ' + i.en + ' ' + i.use).toLowerCase()) + '">' +
        '<td class="tg"><a href="' + G.catHref(i) + '">' + G.esc(i.tag) + '</a></td><td class="enn">' + G.esc(i.en) + '</td><td><b>' + G.esc(i.ar) + '</b></td><td>' + G.esc(i.use) + '</td></tr>';
    });
  });
  tb.innerHTML = html;
  var q = document.getElementById('q'), sel = document.getElementById('c-cat');
  sel.innerHTML = '<option value="all">كل الأقسام</option>' + G.cats.map(function (c) { return '<option value="' + c.id + '">' + c.ar + '</option>'; }).join('');
  function filter() {
    var s = q.value.trim().toLowerCase();
    G.cats.forEach(function (c) {
      var rows = tb.querySelectorAll('[data-row="' + c.id + '"]'), vis = 0;
      [].forEach.call(rows, function (r) {
        var ok = (sel.value === 'all' || sel.value === c.id) && (!s || r.dataset.s.indexOf(s) > -1);
        r.hidden = !ok; if (ok) vis++;
      });
      tb.querySelector('[data-grp="' + c.id + '"]').hidden = vis === 0;
    });
  }
  q.oninput = filter; sel.onchange = filter;
  document.getElementById('print').onclick = function () { window.print(); };
})();
