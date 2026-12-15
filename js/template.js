/* القالب الجاهز: مرّري الفأرة على أي وسم لتعرفي اسمه ومعناه
   All rights reserved, سناء البنا (Sana Al-Banna) */
(function () {
  var G = window.GUIDE, wrap = document.getElementById('tpl'), pre = document.getElementById('tpl-code');
  var CODE = [
    '<!DOCTYPE html>',
    '<html lang="en">',
    '<head>',
    '  <meta charset="UTF-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
    '  <meta name="description" content="Guided day trips to Petra, Wadi Rum and the Dead Sea.">',
    '  <title>Petra Tours – Home</title>',
    '  <link rel="stylesheet" href="css/style.css">',
    '</head>',
    '<body>',
    '',
    '  <header>',
    '    <h1>Petra Tours</h1>',
    '    <nav>',
    '      <ul>',
    '        <li><a href="index.html">Home</a></li>',
    '        <li><a href="tours.html">Tours</a></li>',
    '        <li><a href="contact.html">Contact</a></li>',
    '      </ul>',
    '    </nav>',
    '  </header>',
    '',
    '  <main>',
    '    <section>',
    '      <h2>Our Day Trips</h2>',
    '      <p>Choose from <strong>three</strong> unforgettable journeys.</p>',
    '      <figure>',
    '        <img src="images/petra.jpg" alt="The Treasury in Petra" width="300">',
    '        <figcaption>The Treasury, Petra</figcaption>',
    '      </figure>',
    '    </section>',
    '',
    '    <section>',
    '      <h2>Prices</h2>',
    '      <table>',
    '        <thead>',
    '          <tr><th>Tour</th><th>Price</th></tr>',
    '        </thead>',
    '        <tbody>',
    '          <tr><td>Petra</td><td>35 JD</td></tr>',
    '          <tr><td>Wadi Rum</td><td>40 JD</td></tr>',
    '        </tbody>',
    '      </table>',
    '    </section>',
    '',
    '    <section>',
    '      <h2>Book a Tour</h2>',
    '      <form action="/book" method="post">',
    '        <label for="name">Name</label>',
    '        <input type="text" id="name" name="name" required>',
    '        <label for="tour">Tour</label>',
    '        <select id="tour" name="tour">',
    '          <option>Petra</option>',
    '          <option>Wadi Rum</option>',
    '        </select>',
    '        <button type="submit">Send</button>',
    '      </form>',
    '    </section>',
    '  </main>',
    '',
    '  <aside>',
    '    <p>Tip: wear comfortable shoes.</p>',
    '  </aside>',
    '',
    '  <footer>',
    '    <p>© 2026 Petra Tours</p>',
    '  </footer>',
    '',
    '  <script src="js/main.js"></script>',
    '</body>',
    '</html>'
  ].join('\n');

  pre.innerHTML = G.highlight(CODE, true);

  var tip = document.createElement('div'); tip.className = 'tpl-tip'; tip.hidden = true; tip.setAttribute('role', 'tooltip');
  wrap.appendChild(tip);
  var pinned = null, hideT;

  function place(el) {
    var id = el.dataset.id, it = G.get(id); if (!it) return;
    clearTimeout(hideT);
    tip.setAttribute('data-cat', it.cat);
    tip.innerHTML = '<span class="tagchip">' + G.esc(it.tag) + '</span><h4>' + G.esc(it.ar) + '</h4><div class="en">' + G.esc(it.en) + '</div>' +
      '<p>نستخدمه ' + G.esc(it.use) + '</p><a href="' + G.catHref(it) + '">افتحي البطاقة الكاملة ←</a>';
    tip.hidden = false;
    var w = wrap.getBoundingClientRect(), r = el.getBoundingClientRect();
    var left = r.left - w.left + r.width + 8, top = r.top - w.top - 6;
    if (left + tip.offsetWidth > w.width) left = Math.max(4, r.left - w.left - tip.offsetWidth - 8);
    if (left < 4) left = 4;
    var maxTop = w.height - tip.offsetHeight - 4;
    tip.style.left = left + 'px'; tip.style.top = Math.max(4, Math.min(top, maxTop)) + 'px';
  }
  function hide() { hideT = setTimeout(function () { if (!pinned) tip.hidden = true; }, 220); }

  pre.addEventListener('mouseover', function (e) { var t = e.target.closest('.tk-link'); if (t && !pinned) place(t); });
  pre.addEventListener('mouseout', function (e) { if (e.target.closest('.tk-link')) hide(); });
  pre.addEventListener('focusin', function (e) { var t = e.target.closest('.tk-link'); if (t) place(t); });
  pre.addEventListener('click', function (e) {
    var t = e.target.closest('.tk-link');
    if (t) { pinned = t; place(t); e.stopPropagation(); }
  });
  tip.addEventListener('mouseenter', function () { clearTimeout(hideT); });
  tip.addEventListener('mouseleave', function () { if (!pinned) hide(); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.tpl-tip')) { pinned = null; tip.hidden = true; } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { pinned = null; tip.hidden = true; } });

  document.getElementById('copy').onclick = function () { G.copy(CODE, this); };
  document.getElementById('download').onclick = function () {
    var blob = new Blob([CODE], { type: 'text/html;charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'index.html'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  };
})();
