(function () {
var S = '<style>\n  table { border-collapse: collapse; }\n  th, td { border: 1px solid #888; padding: 6px 12px; }\n</style>\n\n';
GUIDE.add('tables', [
{ id:'table', tag:'<table>', en:'Table', ar:'جدول',
  use:'لعرض البيانات في صفوف وأعمدة',
  what:'الوسم الأب للجدول كله. بداخله صفوف tr، وبداخل كل صف خلايا th أو td.',
  benefit:'يعرض الأسعار والمواعيد والمقارنات بشكل منظم يسهل قراءته.',
  when:'للبيانات المتجانسة فقط (أسعار، جدول رحلات). لا نستخدمه لتقسيم الصفحة؛ للتقسيم نستخدم div وCSS.',
  code:S + '<table>\n  <tr>\n    <th>Tour</th>\n    <th>Price</th>\n  </tr>\n  <tr>\n    <td>Petra</td>\n    <td>35 JD</td>\n  </tr>\n</table>',
  h:200, tip:'الجدول بدون CSS يظهر بلا حدود. الحدود تأتي من قاعدة border في style كما في المثال.' },

{ id:'caption', tag:'<caption>', en:'Table Caption', ar:'عنوان الجدول',
  use:'لكتابة عنوان يشرح محتوى الجدول',
  what:'نص يظهر فوق الجدول ويصف ما فيه. يُكتب مباشرة بعد وسم table.',
  benefit:'يعرف الزائر وقارئ الشاشة موضوع الجدول قبل قراءة بياناته.',
  when:'كلما كان للجدول موضوع يحتاج عنواناً: «أسعار الرحلات».',
  code:S + '<table>\n  <caption>Tour prices (per person)</caption>\n  <tr><th>Tour</th><th>Price</th></tr>\n  <tr><td>Petra</td><td>35 JD</td></tr>\n</table>',
  h:200 },

{ id:'thead', tag:'<thead>', en:'Table Head', ar:'رأس الجدول',
  use:'لتجميع صف العناوين في أعلى الجدول',
  what:'يجمع صفوف العناوين (الأعمدة) في الجزء العلوي من الجدول.',
  benefit:'يفصل العناوين عن البيانات، فيسهل تنسيقها بلون مختلف، ويفهمها قارئ الشاشة.',
  when:'في الجداول التي لها صف عناوين. يأتي قبل tbody.',
  code:S + '<style> thead { background: #dbeafe; } </style>\n<table>\n  <thead>\n    <tr><th>Tour</th><th>Price</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Petra</td><td>35 JD</td></tr>\n  </tbody>\n</table>',
  h:200 },

{ id:'tbody', tag:'<tbody>', en:'Table Body', ar:'جسم الجدول',
  use:'لتجميع صفوف البيانات في الجدول',
  what:'يجمع صفوف البيانات الأساسية للجدول، أي كل ما عدا الرأس.',
  benefit:'ينظّم الجدول الكبير، ويتيح تنسيق صفوف البيانات بشكل مستقل عن العناوين.',
  when:'مع thead في الجداول المرتبة، بعد thead.',
  code:S + '<style> tbody tr:nth-child(even) { background: #f1f5f9; } </style>\n<table>\n  <thead>\n    <tr><th>Tour</th><th>Price</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Petra</td><td>35 JD</td></tr>\n    <tr><td>Wadi Rum</td><td>40 JD</td></tr>\n    <tr><td>Dead Sea</td><td>30 JD</td></tr>\n  </tbody>\n</table>',
  h:240, tip:'لاحظ تلوين الصفوف بالتناوب في النتيجة، هذا أثر قاعدة CSS على tbody.' },

{ id:'tr', tag:'<tr>', en:'Table Row', ar:'صف في الجدول',
  use:'لإنشاء صف أفقي في الجدول',
  what:'يمثل صفاً واحداً. بداخله خلايا th أو td بعدد الأعمدة.',
  benefit:'يحدد كل صف من صفوف الجدول.',
  when:'مرة لكل صف: صف للعناوين وصف لكل سجل بيانات.',
  code:S + '<table>\n  <tr>              <!-- row 1 -->\n    <th>Tour</th>\n    <th>Price</th>\n  </tr>\n  <tr>              <!-- row 2 -->\n    <td>Petra</td>\n    <td>35 JD</td>\n  </tr>\n</table>',
  h:200 },

{ id:'th', tag:'<th>', en:'Table Header Cell', ar:'خلية عنوان',
  use:'لإنشاء خلية عنوان لعمود أو صف',
  what:'خلية عنوان. يعرضها المتصفح غامقة ومتوسطة عادة، ويعرفها قارئ الشاشة كعنوان للعمود.',
  benefit:'تساعد الزائر على فهم ماذا يمثل كل عمود، وهي تدعم سهولة الوصول (Accessibility).',
  when:'في صف العناوين، وفي أول خلية بالصف إن كانت عنواناً للصف.',
  code:S + '<table>\n  <tr>\n    <th>Tour</th>\n    <th>Duration</th>\n    <th>Price</th>\n  </tr>\n  <tr>\n    <td>Petra</td><td>8 hours</td><td>35 JD</td>\n  </tr>\n</table>',
  h:200 },

{ id:'td', tag:'<td>', en:'Table Data Cell', ar:'خلية بيانات',
  use:'لإنشاء خلية تحتوي بيانات',
  what:'خلية عادية تحمل معلومة: نصاً أو رقماً أو صورة أو حتى رابطاً.',
  benefit:'تضع بياناتك في مكانها الصحيح تحت عنوان العمود.',
  when:'في كل خلية بيانات داخل tr. عدد الخلايا في كل صف يجب أن يساوي عدد الأعمدة.',
  code:S + '<table>\n  <tr><th>Tour</th><th>Book</th></tr>\n  <tr>\n    <td>Petra</td>\n    <td><a href="#">Book now</a></td>\n  </tr>\n</table>',
  h:200, tip:'لدمج خلايا استخدم الخاصية colspan (انظر قسم الخصائص).' }
]);
})();
