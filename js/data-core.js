/* دليل وسوم HTML — بيانات الأقسام وأدوات مشتركة
   All rights reserved, سناء البنا (Sana Al-Banna) */
window.GUIDE = {
  cats: [
    { id:'structure',   file:'structure.html',   ar:'هيكل الصفحة',            en:'Page Structure',        kind:'tag',
      desc:'الوسوم التي تبني «الهيكل العظمي» لأي صفحة: من أول سطر حتى الرأس والجسم، وما يخصّ محركات البحث والجوال.',
      spec:'Unit 6 · A1 SEO meta tags · B2 HTML5 · C2 doc types' },
    { id:'layout',      file:'layout.html',      ar:'تقسيم الصفحة وتخطيطها',  en:'Layout & Semantic Tags', kind:'tag', boxes:true,
      desc:'وسوم تقسيم الصفحة إلى رأس وقائمة ومحتوى وتذييل. المربعات المنقّطة في النتائج توضّح لك حدود كل وسم.',
      spec:'Unit 6 · A1 site layout, white space · B2 HTML5 · C2 box model' },
    { id:'text',        file:'text.html',        ar:'النصوص والقوائم',         en:'Text & Lists',          kind:'tag',
      desc:'العناوين والفقرات والقوائم وإبراز الكلمات المهمة. هذا ما يقرؤه الزائر أكثر من أي شيء آخر.',
      spec:'Unit 6 · A1 typography, clarity · B2 HTML' },
    { id:'links-media', file:'links-media.html', ar:'الروابط والصور والوسائط', en:'Links & Media',         kind:'tag',
      desc:'التنقل بين الصفحات، والصور، والصوت، والفيديو، وتضمين الخرائط.',
      spec:'Unit 6 · B2 navigation, hyperlinks, anchors · embedded multimedia' },
    { id:'tables',      file:'tables.html',      ar:'الجداول',                 en:'Tables',                kind:'tag',
      desc:'تنظيم الأسعار والمواعيد والمقارنات في صفوف وأعمدة واضحة.',
      spec:'Unit 6 · B2 Tables' },
    { id:'forms',       file:'forms.html',       ar:'النماذج وحقول الإدخال',   en:'Forms & Inputs',        kind:'tag',
      desc:'كل ما تحتاجه لجمع بيانات الزائر: الاسم والبريد والاختيارات والرسائل والأزرار.',
      spec:'Unit 6 · B2 forms, text field, text area, buttons, radio buttons, check boxes' },
    { id:'interactive', file:'interactive.html', ar:'العناصر التفاعلية',       en:'Interactive Elements',  kind:'tag',
      desc:'النقاط الساخنة على الصور، والمحتوى القابل للطي، والنوافذ المنبثقة.',
      spec:'Unit 6 · B2 interactive components: hot spots, pop-ups' },
    { id:'attributes',  file:'attributes.html',  ar:'الخصائص (Attributes)',    en:'Attributes',            kind:'attr',
      desc:'الخصائص هي «الإعدادات» التي نكتبها داخل وسم الفتح لتغيّر سلوك الوسم أو شكله أو تربطه بشيء آخر.',
      spec:'Unit 6 · B2 accessibility (alt), W3C standards · C1 handling events' }
  ],
  items: [],
  add: function (cat, list) {
    list.forEach(function (i) { i.cat = cat; window.GUIDE.items.push(i); });
  }
};
