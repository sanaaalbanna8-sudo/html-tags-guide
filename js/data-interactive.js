GUIDE.add('interactive', [
{ id:'map-area', tag:'<map> + <area>', en:'Image Map & Area (Hot Spots)', ar:'خريطة الصورة والنقاط الساخنة',
  use:'لتحويل مناطق من صورة واحدة إلى روابط (نقاط ساخنة)',
  what:'نحدد داخل صورة واحدة مناطق قابلة للضغط. الوسم map يعرّف الخريطة باسم، وكل area يرسم منطقة (مستطيل rect أو دائرة circle) ورابطها. وتُربط الصورة بالخاصية usemap.',
  benefit:'صورة واحدة تصبح عدة روابط تفاعلية: خريطة تضغط على مدينة فيها، أو صورة لمبنى تضغط على قسم منه.',
  when:'في خريطة تفاعلية للرحلات، أو صورة تعريفية لأقسام. الإحداثيات coords بالبكسل من الزاوية العلوية اليسرى للصورة.',
  code:'<img src="images/map.png" alt="Jordan map"\n     usemap="#jordan" width="300">\n\n<map name="jordan">\n  <area shape="rect" coords="20,60,120,150"\n        href="#petra" alt="Petra">\n  <area shape="circle" coords="230,45,30"\n        href="#aqaba" alt="Aqaba">\n</map>',
  h:230, tip:'مرّر الفأرة فوق المستطيل والدائرة في النتيجة: يتحول المؤشر إلى يد لأنهما صارا رابطين.' },

{ id:'details', tag:'<details>', en:'Details (Disclosure)', ar:'محتوى قابل للطي',
  use:'لإخفاء المحتوى وإظهاره بضغطة واحدة (مثل الأسئلة الشائعة)',
  what:'عنصر يخفي محتواه ويظهره عند الضغط على عنوانه، بدون أي كود JavaScript.',
  benefit:'ينظّف الصفحة من النصوص الطويلة، ويترك للزائر حرية فتح ما يهمه فقط.',
  when:'للأسئلة الشائعة (FAQ)، والتفاصيل الإضافية، وشروط الحجز.',
  code:'<details>\n  <summary>Can I cancel my booking?</summary>\n  <p>Yes, free cancellation up to 24 hours before.</p>\n</details>\n\n<details open>\n  <summary>Is lunch included?</summary>\n  <p>Yes, a traditional lunch.</p>\n</details>',
  h:200, tip:'الخاصية open تجعل القسم مفتوحاً منذ البداية.' },

{ id:'summary', tag:'<summary>', en:'Summary', ar:'عنوان المحتوى القابل للطي',
  use:'لكتابة العنوان الظاهر الذي يضغط عليه الزائر',
  what:'العنوان الذي يبقى ظاهراً دائماً داخل details. الضغط عليه يفتح المحتوى أو يغلقه.',
  benefit:'يخبر الزائر ماذا سيجد قبل أن يفتح، ويظهر بجانبه سهم تلقائياً.',
  when:'أول عنصر داخل details، ويُكتب بصيغة سؤال أو عنوان قصير واضح.',
  code:'<details>\n  <summary>What should I bring?</summary>\n  <ul>\n    <li>Water</li>\n    <li>Hat</li>\n    <li>Camera</li>\n  </ul>\n</details>',
  h:200 },

{ id:'dialog', tag:'<dialog>', en:'Dialog (Pop-up)', ar:'نافذة منبثقة',
  use:'لعمل نافذة منبثقة (Pop-up) تظهر فوق الصفحة',
  what:'نافذة حوارية جاهزة في HTML5. تبقى مخفية، ونفتحها بكود JavaScript بالدالة showModal() ونغلقها بـ close().',
  benefit:'نافذة تنبيه أو عرض أو تأكيد تظهر فوق الصفحة مع تعتيم الخلفية، بشكل أنيق وبدون مكتبات.',
  when:'للعروض الخاصة، تأكيد الحجز، عرض صورة مكبّرة. لا تفرط في استخدامها حتى لا تزعج الزائر.',
  code:'<button onclick="box.showModal()">Open offer</button>\n\n<dialog id="box">\n  <h3>Summer offer</h3>\n  <p>Book now and get 10% off!</p>\n  <button onclick="box.close()">Close</button>\n</dialog>',
  h:260, tip:'اضغط Open offer ثم Close في النتيجة. لاحظ الربط بين id="box" والكود box.showModal().' }
]);
