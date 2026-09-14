const I18N = {
  ar: {
    appTitle: 'منشئ التقارير الفنية',
    appSub: 'ربط جديد | صيانة جديدة | ليبلنك',
    chooseType: 'اختر نوع التقرير',
    ocrTitle: 'استخراج المعلومات من الصور (اختياري)',
    ocrHint1: 'ارفع صورة (أو أكثر) للتقرير، وستُملأ الحقول تلقائياً. ركّز الكاميرا جيداً على نص الصورة وأعدها بزاوية مستقيمة إن لم تكن القراءة دقيقة.',
    pick: 'اختيار صور من الجهاز',
    camera: 'التقاط صورة',
    ocrBtn: 'استخراج المعلومات وملء الحقول',
    rawText: 'النص الخام المستخرج من الصور',
    formTitle: 'البيانات - راجعها وعدّلها',
    generate: 'توليد التقرير وحفظه في الأرشيف',
    copy: 'نسخ النص',
    copied: 'تم نسخ النص',
    print: 'طباعة',
    clear: 'مسح البيانات',
    clearConfirm: 'هل تريد مسح كل بيانات النموذج؟',
    previewTitle: 'التقرير الناتج',
    archiveTitle: 'الأرشيف - لمراجعة التقارير لاحقاً',
    archiveCount: 'تقرير في الأرشيف',
    archiveEmpty: 'لا توجد تقارير محفوظة بعد.',
    exportAll: 'تصدير كل الأرشيف (.txt)',
    view: 'عرض',
    download: 'تحميل .txt',
    delete: 'حذف',
    deleteConfirm: 'حذف هذا التقرير من الأرشيف؟',
    reportSaved: 'تم توليد التقرير وحفظه في الأرشيف',
    ocrRun: 'معالجة الصور والتحليل... يرجى الانتظار',
    ocrDone: 'تم ملء الحقول من الصور. راجعها قبل الإنشاء.',
    ocrNoText: 'لم يتم العثور على نص واضح في الصور.',
    ocrFail: 'فشل الاستخراج من الصور.',
    emptyFill: 'الحقول التالية لم تتعبأ تلقائياً (أكملها يدوياً):',
    needType: 'اختر نوع التقرير أولاً لإجراء الاستخراج.',
    needImage: 'اختر صورة واحدة على الأقل.',
    groupMain: 'بيانات أساسية',
    groupMaterials: 'الصرفيات',
    groupSummary: 'الملخص',
    tOnly: 'أرقام فقط',
    imgIndex: 'صورة',
  },
  en: {
    appTitle: 'Technical Reports Builder',
    appSub: 'New Connection | Maintenance | Labelink',
    chooseType: 'Choose report type',
    ocrTitle: 'Extract info from images (optional)',
    ocrHint1: 'Upload one or more report images and fields will be auto-filled. Focus the camera well on the text and retake straight-on if the reading is inaccurate.',
    pick: 'Choose images from device',
    camera: 'Take photo',
    ocrBtn: 'Extract info & fill fields',
    rawText: 'Raw text extracted from the images',
    formTitle: 'Data - review and edit',
    generate: 'Generate report & save to archive',
    copy: 'Copy text',
    copied: 'Copied',
    print: 'Print',
    clear: 'Clear data',
    clearConfirm: 'Clear all form data?',
    previewTitle: 'Generated report',
    archiveTitle: 'Archive - to review later',
    archiveCount: 'reports in archive',
    archiveEmpty: 'No saved reports yet.',
    exportAll: 'Export all (.txt)',
    view: 'View',
    download: 'Download .txt',
    delete: 'Delete',
    deleteConfirm: 'Delete this report?',
    reportSaved: 'Report generated and saved to archive',
    ocrRun: 'Processing images & analyzing... please wait',
    ocrDone: 'Fields filled from the images. Review before generating.',
    ocrNoText: 'No clear text found in the images.',
    ocrFail: 'Image extraction failed.',
    emptyFill: 'Fields not auto-filled (fill manually):',
    needType: 'Choose a report type first.',
    needImage: 'Select at least one image.',
    groupMain: 'Main data',
    groupMaterials: 'Materials (expenses)',
    groupSummary: 'Summary',
    tOnly: 'Numbers only',
    imgIndex: 'Image',
  },
};

const REPORTS = {
  link: {
    key: 'link',
    ar: 'ربط جديد',
    en: 'New Connection',
    cliche: `تفعيل مشترك جديد

رقم التكت: {{ticket}}
المحافظة: {{governorate}}
القضاء او الناحية: {{qada}}
الاسم القديم: {{oldName}}
الاسم الجديد: {{newName}}
الرقم: {{number}}
اليوزر: {{user}}
الباسوورد: {{password}}
السيريال: {{serial}}
كود التطبيق: {{appCode}}
معلومات: {{info}}
الصرفيات:-

• هوك فراشه عدد : {{hockFarasha}}
• هوك حديد عدد : {{hockHadeed}}
• شناطة ستيل عدد : {{snataSteel}}
• شناطة بلاستك : {{snataPlastick}}
• كيبل طول : {{cableLen}}
• كلبسات عدد: {{clips}}
• تري كيبل (روطة) عدد: {{triCable}}
• تيب عدد: {{tape}}
• اونيو : {{onyou}}

المبلغ المستلم بالدينار : {{amount}}
الوكيل : {{agent}}
المواد من : {{materialsFrom}}

الفني المساعد: {{helper}}`,
    fields: [
      { key: 'ticket', ar: 'رقم التكت', en: 'Ticket No.', group: 'main' },
      { key: 'governorate', ar: 'المحافظة', en: 'Governorate', group: 'main' },
      { key: 'qada', ar: 'القضاء أو الناحية', en: 'District', group: 'main' },
      { key: 'oldName', ar: 'الاسم القديم', en: 'Old name', group: 'main' },
      { key: 'newName', ar: 'الاسم الجديد', en: 'New name', group: 'main' },
      { key: 'number', ar: 'الرقم', en: 'Number', group: 'main' },
      { key: 'user', ar: 'اليوزر', en: 'Username', group: 'main' },
      { key: 'password', ar: 'الباسوورد', en: 'Password', group: 'main' },
      { key: 'serial', ar: 'السيريال', en: 'Serial', group: 'main' },
      { key: 'appCode', ar: 'كود التطبيق', en: 'App code', group: 'main' },
      { key: 'info', ar: 'معلومات', en: 'Notes', type: 'multiline', group: 'main' },
      { key: 'hockFarasha', ar: 'هوك فراشة عدد', en: 'Butterfly hook', type: 'number', group: 'materials' },
      { key: 'hockHadeed', ar: 'هوك حديد عدد', en: 'Iron hook', type: 'number', group: 'materials' },
      { key: 'snataSteel', ar: 'شناطة ستيل عدد', en: 'Steel clamp', type: 'number', group: 'materials' },
      { key: 'snataPlastick', ar: 'شناطة بلاستك عدد', en: 'Plastic clamp', type: 'number', group: 'materials' },
      { key: 'cableLen', ar: 'كيبل (طول، متر)', en: 'Cable length (m)', type: 'number', group: 'materials' },
      { key: 'clips', ar: 'كلبسات عدد', en: 'Clips', type: 'number', group: 'materials' },
      { key: 'triCable', ar: 'تري كيبل (روطة) عدد', en: 'Triple cable (coil)', type: 'number', group: 'materials' },
      { key: 'tape', ar: 'تيب عدد', en: 'Tape', type: 'number', group: 'materials' },
      { key: 'onyou', ar: 'اونيو', en: 'Union', group: 'materials' },
      { key: 'amount', ar: 'المبلغ المستلم بالدينار', en: 'Amount received (IQD)', type: 'number', group: 'summary' },
      { key: 'agent', ar: 'الوكيل', en: 'Agent', group: 'summary' },
      { key: 'materialsFrom', ar: 'المواد من', en: 'Materials from', def: 'سلسلة الابداع', group: 'summary' },
      { key: 'helper', ar: 'الفني المساعد', en: 'Assistant technician', group: 'summary' },
    ],
    parseFields: [
      { key: 'ticket', aliases: ['رقم التكت', 'رقم المهمه', 'رقم المهمة', 'رمز المهمه', 'رمز المهمة', 'التكت', 'المهمه'] },
      { key: 'governorate', aliases: ['المحافظه', 'المحافظة', 'المحافظات'] },
      { key: 'qada', aliases: ['القضاء او الناحيه', 'القضاء والناحيه', 'القضاء والناحية', 'القضاء او الناحية', 'الناحيه', 'الناحية'] },
      { key: 'oldName', aliases: ['الاسم القديم', 'الاسم القديمه', 'القديم'] },
      { key: 'newName', aliases: ['الاسم الجديد', 'الاسم الجديده', 'الجديد'] },
      { key: 'number', aliases: ['الرقم الجديد', 'الرقم'] },
      { key: 'user', aliases: ['اليوزر', 'الاوزر', 'يوزر'] },
      { key: 'password', aliases: ['الباسوورد', 'الباسورد', 'الباس وورد', 'الباسوورد :'] },
      { key: 'serial', aliases: ['السيريال', 'السريال', 'السيريالة'] },
      { key: 'appCode', aliases: ['كود التطبيق', 'كود التطبيك'] },
      { key: 'info', aliases: ['معلومات', 'ملاحظات'], multiline: true },
      { key: 'hockFarasha', aliases: ['هوك فراشه', 'هوك فراشة'], numeric: true },
      { key: 'hockHadeed', aliases: ['هوك حديد'], numeric: true },
      { key: 'snataSteel', aliases: ['شناطه ستيل', 'شناطة ستيل'], numeric: true },
      { key: 'snataPlastick', aliases: ['شناطه بلاستك', 'شناطه بلاستيك', 'شناطة بلاستك'], numeric: true },
      { key: 'cableLen', aliases: ['كيبل طول', 'طول الكيبل'], numeric: true },
      { key: 'clips', aliases: ['كلبسات', 'كلبست'], numeric: true },
      { key: 'triCable', aliases: ['تري كيبل', 'تري كيبل (روطه)'], numeric: true },
      { key: 'tape', aliases: ['تيب'], numeric: true },
      { key: 'onyou', aliases: ['اونيو'] },
      { key: 'amount', aliases: ['المبلغ المستلم', 'المستلم بالدينار', 'المبلغ'], numeric: true },
      { key: 'agent', aliases: ['الوكيل'] },
      { key: 'materialsFrom', aliases: ['المواد من', 'الموادمن'] },
      { key: 'helper', aliases: ['الفني المساعد', 'الفني المساعدة', 'الفني'] },
    ],
  },

  maintenance: {
    key: 'maintenance',
    ar: 'صيانة جديدة',
    en: 'New Maintenance',
    cliche: `تقرير صيانة جديدة

• رقم التكت: {{ticket}}
• الزون : {{zone}}
• رقم العمود: {{poleNo}}
• اسم المشترك : {{subscriber}}
• رقم المشترك: {{subNumber}}
• يوزر المشترك : {{subUser}}
• احداثي المنزل : {{homeCords}}

تفاصيل العمل: {{workDetails}}

الصرفيات:-

• هوك فراشه عدد : {{hockFarasha}}
• هوك حديد عدد : {{hockHadeed}}
• شناطة ستيل عدد : {{snataSteel}}
• شناطة بلاستك : {{snataPlastick}}
• فيشة اخضر: {{feshaGreen}}
• فيشة ازرقUPC : {{feshaBlueUPC}}
• كيبل طول : {{cableLen}}
• كلبسات عدد: {{clips}}
• كيبل تري(روطة) عدد: {{triCable}}
• تيب عدد: {{tape}}
• انيو تيندا : {{onyouTenda}}

مبلغ الصيانة المستلم بالدينار: {{amount}}

الفني المساعد: {{helper}}`,
    fields: [
      { key: 'ticket', ar: 'رقم التكت', en: 'Ticket No.', group: 'main' },
      { key: 'zone', ar: 'الزون', en: 'Zone', group: 'main' },
      { key: 'poleNo', ar: 'رقم العمود', en: 'Pole No.', group: 'main' },
      { key: 'subscriber', ar: 'اسم المشترك', en: 'Subscriber name', group: 'main' },
      { key: 'subNumber', ar: 'رقم المشترك', en: 'Subscriber No.', group: 'main' },
      { key: 'subUser', ar: 'يوزر المشترك', en: 'Subscriber username', group: 'main' },
      { key: 'homeCords', ar: 'احداثي المنزل', en: 'Home coordinates', group: 'main' },
      { key: 'workDetails', ar: 'تفاصيل العمل', en: 'Work details', type: 'multiline', group: 'main' },
      { key: 'hockFarasha', ar: 'هوك فراشة عدد', en: 'Butterfly hook', type: 'number', group: 'materials' },
      { key: 'hockHadeed', ar: 'هوك حديد عدد', en: 'Iron hook', type: 'number', group: 'materials' },
      { key: 'snataSteel', ar: 'شناطة ستيل عدد', en: 'Steel clamp', type: 'number', group: 'materials' },
      { key: 'snataPlastick', ar: 'شناطة بلاستك عدد', en: 'Plastic clamp', type: 'number', group: 'materials' },
      { key: 'feshaGreen', ar: 'فيشة اخضر', en: 'Green connector', type: 'number', group: 'materials' },
      { key: 'feshaBlueUPC', ar: 'فيشة ازرق UPC', en: 'Blue UPC connector', type: 'number', group: 'materials' },
      { key: 'cableLen', ar: 'كيبل (طول، متر)', en: 'Cable length (m)', type: 'number', group: 'materials' },
      { key: 'clips', ar: 'كلبسات عدد', en: 'Clips', type: 'number', group: 'materials' },
      { key: 'triCable', ar: 'كيبل تري (روطة) عدد', en: 'Triple cable (coil)', type: 'number', group: 'materials' },
      { key: 'tape', ar: 'تيب عدد', en: 'Tape', type: 'number', group: 'materials' },
      { key: 'onyouTenda', ar: 'انيو تيندا', en: 'Tenda union', group: 'materials' },
      { key: 'amount', ar: 'مبلغ الصيانة المستلم بالدينار', en: 'Maintenance amount (IQD)', type: 'number', group: 'summary' },
      { key: 'helper', ar: 'الفني المساعد', en: 'Assistant technician', group: 'summary' },
    ],
    parseFields: [
      { key: 'ticket', aliases: ['رقم التكت', 'رقم المهمه', 'رقم المهمة', 'رمز المهمه', 'رمز المهمة', 'التكت', 'المهمه'] },
      { key: 'zone', aliases: ['الزون', 'الزونه', 'الزون :', 'ال زون'] },
      { key: 'poleNo', aliases: ['رقم العمود', 'العمود'] },
      { key: 'subscriber', aliases: ['اسم المشترك', 'اسم المشتركه'] },
      { key: 'subNumber', aliases: ['رقم المشترك', 'رقم الاشتراك'] },
      { key: 'subUser', aliases: ['يوزر المشترك', 'المستخدم المشترك'] },
      { key: 'homeCords', aliases: ['احداثي المنزل', 'احداثيات المنزل', 'احداثية المنزل', 'احداثى المنزل'] },
      { key: 'workDetails', aliases: ['تفاصيل العمل', 'تفاصيل عمل'], multiline: true },
      { key: 'hockFarasha', aliases: ['هوك فراشه', 'هوك فراشة'], numeric: true },
      { key: 'hockHadeed', aliases: ['هوك حديد'], numeric: true },
      { key: 'snataSteel', aliases: ['شناطه ستيل', 'شناطة ستيل'], numeric: true },
      { key: 'snataPlastick', aliases: ['شناطه بلاستك', 'شناطه بلاستيك', 'شناطة بلاستك'], numeric: true },
      { key: 'feshaGreen', aliases: ['فيشه اخضر', 'فيشة اخضر'], numeric: true },
      { key: 'feshaBlueUPC', aliases: ['فيشه ازرق', 'فيشة ازرق'], numeric: true },
      { key: 'cableLen', aliases: ['كيبل طول', 'طول الكيبل'], numeric: true },
      { key: 'clips', aliases: ['كلبسات', 'كلبست'], numeric: true },
      { key: 'triCable', aliases: ['كيبل تري', 'كيبل تري (روطه)'], numeric: true },
      { key: 'tape', aliases: ['تيب'], numeric: true },
      { key: 'onyouTenda', aliases: ['انيو تيندا', 'انيو تنده', 'انيو تينده'], numeric: true },
      { key: 'amount', aliases: ['المبلغ المستلم', 'مبلغ الصيانه المستلم', 'مبلغ الصيانه', 'مبلغ الصلح'], numeric: true },
      { key: 'helper', aliases: ['الفني المساعد', 'الفني المساعدة', 'الفني'] },
    ],
  },

  labelink: {
    key: 'labelink',
    ar: 'ليبلنك',
    en: 'Labelink',
    cliche: `تقرير صيانة جديدة

• رقم التكت :- {{ticket}}
• الزون :- {{zone}}
• رقم العمود :- {{poleNo}}
• نوع المشكلة :- {{problemType}}

تفاصيل العمل :-

{{workDetails}}

انجاز الاتي : {{done}}

عدد الفاتات المنجزة : {{faucetsDone}}

شكراً لتعاونكم..

الفني المساعد: {{helper}}`,
    fields: [
      { key: 'ticket', ar: 'رقم التكت', en: 'Ticket No.', group: 'main' },
      { key: 'zone', ar: 'الزون', en: 'Zone', group: 'main' },
      { key: 'poleNo', ar: 'رقم العمود', en: 'Pole No.', group: 'main' },
      { key: 'problemType', ar: 'نوع المشكلة', en: 'Issue type', def: 'QR-Code', group: 'main' },
      { key: 'workDetails', ar: 'تفاصيل العمل', en: 'Work details', type: 'multiline', def: 'تحية طيبة..\nبعد الوصول الى الزون\nتم اجراء عملية الليبلنك\nبشكل ممتاز وحسب المواصفات المطلوبة', group: 'main' },
      { key: 'done', ar: 'انجاز الاتي', en: 'Completed items', type: 'number', def: '1', group: 'summary' },
      { key: 'faucetsDone', ar: 'عدد الفاتات المنجزة', en: 'Completed faucets', type: 'number', def: '1', group: 'summary' },
      { key: 'helper', ar: 'الفني المساعد', en: 'Assistant technician', group: 'summary' },
    ],
    parseFields: [
      { key: 'ticket', aliases: ['رقم التكت', 'رقم المهمه', 'رقم المهمة', 'رمز المهمه', 'رمز المهمة', 'التكت', 'المهمه'] },
      { key: 'zone', aliases: ['الزون', 'الزونه'] },
      { key: 'poleNo', aliases: ['رقم العمود', 'العمود'] },
      { key: 'problemType', aliases: ['نوع المشكله', 'نوع المشكلة'] },
      { key: 'workDetails', aliases: ['تفاصيل العمل', 'تفاصيل عمل'], multiline: true },
      { key: 'done', aliases: ['انجاز الاتي', 'انجازات الاتي', 'الانجاز الاتي'], numeric: true },
      { key: 'faucetsDone', aliases: ['عدد الفاتات المنجزه', 'عدد الفتات المنجزه', 'الفاتات المنجزه'], numeric: true },
      { key: 'helper', aliases: ['الفني المساعد', 'الفني المساعدة', 'الفني'] },
    ],
  },
};

const GROUP_LABEL_KEY = { main: 'groupMain', materials: 'groupMaterials', summary: 'groupSummary' };
const ARCHIVE_KEY = 'report_archive_v1';
const DRAFT_KEY = 'report_draft_v1';

let lang = localStorage.getItem('report_lang') || 'ar';
let currentType = null;
let selectedImages = [];
let ocrBusy = false;

const $ = (id) => document.getElementById(id);

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
}

function collectI18n() {
  document.querySelectorAll('[data-t]').forEach((el) => {
    const k = el.getAttribute('data-t');
    if (k && I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  $('langToggle').textContent = lang === 'ar' ? 'EN' : 'ع';
}

function applyLang() {
  document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
  collectI18n();
  if (currentType) renderForm(currentType);
  renderArchive();
}

function pad(n) { return String(n).padStart(2, '0'); }

function formatDateTime(d) {
  const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()} - ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function normalize(s) {
  return String(s)
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[إأآ]/g, 'ا')
    .replace(/ؤ/g, 'و')
    .replace(/ئ|ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[«»"'،.؛]/g, '');
}

function toLatinDigits(s) {
  return String(s)
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
}

function buildCompact(str) {
  let compact = '';
  const map = [];
  const s = String(str || '').toLowerCase();
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (!/\s/.test(c)) { compact += c; map.push(i); }
  }
  return { compact, map };
}

function aliasKeys(aliases) {
  return aliases.map((a) => buildCompact(normalize(a)).compact).filter((k) => k);
}

function renderTypeCards() {
  const box = $('typeCards');
  box.innerHTML = '';
  Object.values(REPORTS).forEach((r) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'type-card' + (r.key === currentType ? ' active' : '');
    el.innerHTML = `<h3>${r.ar}</h3><p>${r.en}</p>`;
    el.addEventListener('click', () => selectType(r.key));
    box.appendChild(el);
  });
}

function selectType(key) {
  currentType = key;
  renderForm(key);
  $('stepOcr').classList.remove('hidden');
  $('ocrBtn').disabled = selectedImages.length === 0;
  document.getElementById('formSection').classList.remove('hidden');
  document.getElementById('previewSection').classList.add('hidden');
  $('reportPreview').textContent = '';
  $('rawTextBox').classList.add('hidden');
  hideOcrBusy();
  renderTypeCards();
  $('stepType').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function defaultValues(cfg) {
  const v = {};
  cfg.fields.forEach((f) => { v[f.key] = f.def != null ? String(f.def) : ''; });
  const draft = loadDraft(cfg.key);
  if (draft) Object.keys(draft).forEach((k) => { if (k in v) v[k] = String(draft[k]); });
  return v;
}

function renderForm(key) {
  const cfg = REPORTS[key];
  const form = $('reportForm');
  const values = defaultValues(cfg);
  const groups = { main: [], materials: [], summary: [] };
  cfg.fields.forEach((f) => { groups[f.group].push(f); });

  let html = '';
  Object.keys(groups).forEach((g) => {
    const list = groups[g];
    if (!list.length) return;
    const isMat = g === 'materials';
    html += `<div class="section-label">${t(GROUP_LABEL_KEY[g])}</div>`;
    html += `<div class="${isMat ? 'materials-grid' : 'fields-grid'}">`;
    list.forEach((f) => {
      const input =
        f.type === 'multiline'
          ? `<textarea name="${f.key}">${escapeHtml(values[f.key])}</textarea>`
          : f.type === 'number'
            ? `<input type="number" name="${f.key}" step="any" min="0" value="${escapeHtml(values[f.key])}">`
            : `<input type="text" name="${f.key}" value="${escapeHtml(values[f.key])}">`;
      html += `<div class="field-row"><label>${f.ar}
        <span class="en">${f.en}${f.type === 'number' ? ' - ' + t('tOnly') : ''}</span></label>${input}</div>`;
    });
    html += '</div>';
  });
  form.innerHTML = html;
}

function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function readForm(cfg) {
  const form = $('reportForm');
  const vals = {};
  cfg.fields.forEach((f) => {
    const el = form.elements.namedItem(f.key);
    vals[f.key] = el ? el.value.trim() : '';
  });
  return vals;
}

function saveDraft(key, values) {
  const all = loadJSON(DRAFT_KEY, {});
  all[key] = values;
  localStorage.setItem(DRAFT_KEY, JSON.stringify(all));
}

function loadDraft(key) {
  const all = loadJSON(DRAFT_KEY, {});
  return all[key] || null;
}

function replaceTokens(tpl, vals) {
  return tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vals ? String(vals[k]) : ''));
}

function buildReportText(typeKey) {
  const cfg = REPORTS[typeKey];
  const vals = readForm(cfg);
  let txt = replaceTokens(cfg.cliche, vals);
  txt = txt.replace(/\n{3,}/g, '\n\n').trim();
  return txt;
}

function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.classList.add('hidden'), 400); }, 2800);
}

function generateReport() {
  if (!currentType) { toast(t('needType')); return; }
  const text = buildReportText(currentType);
  $('reportPreview').textContent = text;
  $('previewSection').classList.remove('hidden');
  saveToArchive(currentType, text);
  toast(t('reportSaved'));
  $('previewSection').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

const copyText = (text) => navigator.clipboard.writeText(text).then(() => toast(t('copied'))).catch(() => {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); toast(t('copied')); } catch (e) {}
  ta.remove();
});

function loadJSON(k, def) {
  try { return JSON.parse(localStorage.getItem(k)) || def; } catch (e) { return def; }
}

function loadArchive() { return loadJSON(ARCHIVE_KEY, []); }
function saveArchive(list) { localStorage.setItem(ARCHIVE_KEY, JSON.stringify(list)); }

function saveToArchive(typeKey, narrative) {
  const now = new Date();
  const header = `=============================================
نوع التقرير : ${REPORTS[typeKey].ar}
التاريخ والوقت : ${formatDateTime(now)}
=============================================`;
  const list = loadArchive();
  list.unshift({ id: now.getTime(), typeKey, dateTime: formatDateTime(now), iso: now.toISOString(), text: header + '\n\n' + narrative });
  saveArchive(list);
  renderArchive();
}

function renderArchive() {
  const list = loadArchive();
  $('archiveCount').textContent = list.length ? `${list.length} ${t('archiveCount')}` : '';
  $('archiveCount2').textContent = list.length ? `${list.length} ${t('archiveCount')}` : '';
  const box = $('archiveList');
  if (!list.length) {
    box.innerHTML = `<div class="archive-empty">${t('archiveEmpty')}</div>`;
    return;
  }
  box.innerHTML = '';
  list.forEach((e) => {
    const row = document.createElement('div');
    row.className = 'archive-entry';
    row.innerHTML = `
      <div class="meta">
        <h4>${REPORTS[e.typeKey] ? REPORTS[e.typeKey].ar : '?'}</h4>
        <p>${e.dateTime}</p>
      </div>
      <div class="btns">
        <button class="btn" data-act="view">${t('view')}</button>
        <button class="btn" data-act="copy">${t('copy')}</button>
        <button class="btn" data-act="download">${t('download')}</button>
        <button class="btn danger" data-act="delete">${t('delete')}</button>
      </div>`;
    row.querySelector('[data-act="view"]').addEventListener('click', () => openModal(e));
    row.querySelector('[data-act="copy"]').addEventListener('click', () => copyText(e.text));
    row.querySelector('[data-act="download"]').addEventListener('click', () => downloadEntry(e));
    row.querySelector('[data-act="delete"]').addEventListener('click', () => {
      if (!confirm(t('deleteConfirm'))) return;
      const arr = loadArchive().filter((x) => x.id !== e.id);
      saveArchive(arr);
      renderArchive();
    });
    box.appendChild(row);
  });
}

function downloadEntry(e) {
  const fname = `report_${new Date(e.iso).toISOString().replace(/[:T]/g, '_').slice(0, 19)}.txt`;
  blobDownload(e.text, fname);
}

function blobDownload(content, fname) {
  const blob = new Blob(['\ufeff' + content], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = fname;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function openModal(e) {
  $('modalTitle').textContent = `${REPORTS[e.typeKey] ? REPORTS[e.typeKey].ar : '?'} - ${e.dateTime}`;
  $('modalBody').textContent = e.text;
  $('modal').classList.remove('hidden');
}

function closeModal() {
  $('modal').classList.add('hidden');
}

function hideOcrBusy() {
  $('ocrBusy').classList.add('hidden');
  $('ocrStatus').textContent = '';
}

function showOcrBusy(statusText) {
  $('ocrBusy').classList.remove('hidden');
  $('ocrBar').style.width = '0%';
  $('ocrStatus').textContent = statusText || t('ocrRun');
}

function setOcrProgress(p, statusText) {
  $('ocrBar').style.width = Math.max(0, Math.min(100, p)) + '%';
  if (statusText != null) $('ocrStatus').textContent = statusText;
}

function otsuThreshold(hist, total) {
  let sum = 0;
  for (let i = 0; i < 256; i++) sum += i * hist[i];
  let sumB = 0;
  let wB = 0;
  let maxVar = -1;
  let th = 127;
  for (let i = 0; i < 256; i++) {
    wB += hist[i];
    if (wB === 0) continue;
    const wF = total - wB;
    if (wF === 0) break;
    sumB += i * hist[i];
    const mB = sumB / wB;
    const mF = (sum - sumB) / wF;
    const between = wB * wF * (mB - mF) * (mB - mF);
    if (between > maxVar) { maxVar = between; th = i; }
  }
  return th;
}

function preprocessImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      try {
        let w = img.naturalWidth;
        let h = img.naturalHeight;
        const maxW = 1800;
        if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const id = ctx.getImageData(0, 0, w, h);
        const d = id.data;
        const hist = new Array(256).fill(0);
        const gray = new Uint8Array(w * h);
        for (let i = 0, j = 0; i < d.length; i += 4, j++) {
          const g = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
          gray[j] = g;
          hist[g]++;
        }
        const th = otsuThreshold(hist, gray.length);
        const out = new Uint8ClampedArray(d.length);
        for (let j = 0; j < gray.length; j++) {
          const v = gray[j] <= th ? 0 : 255;
          const k = j * 4;
          out[k] = v; out[k + 1] = v; out[k + 2] = v; out[k + 3] = 255;
        }
        ctx.putImageData(new ImageData(out, w, h), 0, 0);
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('blob fail'))), 'image/png');
      } catch (err) { reject(err); }
      finally { URL.revokeObjectURL(url); }
    };
    img.onerror = reject;
    img.src = url;
  });
}

async function extractAllImages() {
  const total = selectedImages.length;
  let combined = '';
  let worker = null;
  try {
    worker = await Tesseract.createWorker(['ara', 'eng'], 1, {
      logger: (m) => {
        if (m.status === 'recognizing text' && m.progress != null) {
          setOcrProgress(Math.round(m.progress * 95));
        }
      },
    });
    for (let i = 0; i < total; i++) {
      setOcrProgress(0, `${t('imgIndex')} ${i + 1}/${total} - ${t('ocrRun')}`);
      let bin = null;
      try { bin = await preprocessImage(selectedImages[i]); } catch (err) { bin = selectedImages[i]; }
      let bestText = '';
      let bestConf = 0;
      const run = async (input, psm) => {
        await worker.setParameters({ tessedit_pageseg_mode: String(psm) });
        const { data } = await worker.recognize(input);
        const conf = data.confidence || 0;
        const text = (data.text || '').trim();
        if (text && conf > bestConf) { bestConf = conf; bestText = text; }
      };
      await run(bin, 3);
      if (bestConf < 30 && bin !== selectedImages[i]) await run(bin, 6);
      if (bestConf < 25) await run(selectedImages[i], 3);
      if (bestText) combined += (combined ? '\n' : '') + bestText;
    }
  } finally {
    if (worker) { try { await worker.terminate(); } catch (e) {} }
  }
  return combined;
}

function parseTextIntoForm(typeKey, raw) {
  const cfg = REPORTS[typeKey];
  const entries = cfg.parseFields;
  const keys = entries.map((e) => ({ key: e.key, ks: aliasKeys(e.aliases) }));
  const ntext = normalize(raw);
  const lines = ntext.split('\n');
  const lineMaps = lines.map((ln) => buildCompact(ln));
  const found = new Set();
  const lineup = {}; // key -> {lineIndex, compactItemIndex, keyLen, alias}

  for (let li = 0; li < lines.length; li++) {
    const lm = lineMaps[li];
    for (let ei = 0; ei < entries.length; ei++) {
      const e = entries[ei];
      if (found.has(e.key)) continue;
      const ks = keys[ei].ks;
      for (let a = 0; a < ks.length; a++) {
        if (!ks[a]) continue;
        const gi = lm.compact.indexOf(ks[a], 0);
        if (gi !== -1) {
          found.add(e.key);
          lineup[e.key] = { li, gi, keyLen: ks[a].length, M: lm.map };
          break;
        }
      }
    }
  }

const isFieldLabel = (ln, selfKey) => {
    let cl = buildCompact(ln).compact;
    while (cl.charAt(0) === '•' || cl.charAt(0) === '*') cl = cl.slice(1);
    if (cl.includes('الصرفيات')) return true;
    for (let ei = 0; ei < entries.length; ei++) {
      const e = entries[ei];
      if (e.key === selfKey) continue;
      const k = keys[ei].ks[0];
      if (k && k.length > 3 && cl.indexOf(k) === 0) return true;
    }
    return false;
  };

  const extractValFromLine = (lineIdx, itemIdx, keyLen, M, selfKey, multiline) => {
    const line = lines[lineIdx];
    const startChar = M[itemIdx + keyLen] != null ? M[itemIdx + keyLen] : line.length;
    let seg = line.slice(startChar);
    seg = seg.replace(/^[\s\-–—:؛,.]*/, '').replace(/[\s\-–—:؛,.]*$/, '');
    let val = seg;
    if (multiline) {
      const parts = [seg.trim()];
      for (let j = lineIdx + 1; j < lines.length; j++) {
        if (isFieldLabel(lines[j], selfKey)) break;
        if (parts.length > 30) break;
        const ln = lines[j].replace(/^[\s\-–—:؛,.]*/, '').replace(/[\s\-–—:؛,.]*$/, '').trim();
        if (ln) parts.push(ln);
      }
      val = parts.join('\n');
    }
    return val;
  };

  const results = {};
  entries.forEach((e) => {
    const hit = lineup[e.key];
    let val = '';
    if (hit) val = extractValFromLine(hit.li, hit.gi, hit.keyLen, hit.M, e.key, !!e.multiline);
    else {
      const hayAll = buildCompact(ntext);
      for (const k of keys[e.key].ks) {
        const fi = hayAll.compact.indexOf(k, 0);
        if (fi !== -1) {
          const startChar = hayAll.map[fi + k.length] != null ? hayAll.map[fi + k.length] : ntext.length;
          let minNext = hayAll.compact.length;
          for (let oi = 0; oi < entries.length; oi++) {
            if (oi < entries.length && entries[oi].key === e.key) continue;
            const ok2 = keys[oi].ks[0];
            if (ok2 && ok2.length > 3) {
              const f2 = hayAll.compact.indexOf(ok2, fi + k.length);
              if (f2 !== -1 && f2 < minNext) minNext = f2;
            }
          }
          const endChar = minNext < hayAll.compact.length ? hayAll.map[minNext] : ntext.length;
          val = ntext.slice(startChar, endChar);
          break;
        }
      }
    }
    let out = val;
    if (e.numeric) {
      const m = toLatinDigits(val).match(/-?\d+(?:[.,]\d+)?/);
      out = m ? m[0].replace(',', '.') : '';
    } else if (e.multiline) {
      out = val.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    } else {
      out = val.replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
    }
    results[e.key] = out;
    if (out !== '') found.add(e.key);
  });

  return { results, found };
}

function setField(key, value) {
  const el = $('reportForm').elements.namedItem(key);
  if (el) el.value = value;
}

function applyResults(typeKey, results, found) {
  const cfg = REPORTS[typeKey];
Object.keys(results).forEach((k) => {
    const f = cfg.fields.find((x) => x.key === k);
    if (k === 'workDetails' && f && f.def && results[k]) {
      const a = buildCompact(normalize(results[k])).compact;
      const b = buildCompact(normalize(f.def)).compact;
      if (a === b) return;
    }
    if (f && f.def != null && results[k] === '') return;
    setField(k, results[k]);
  });
const note = $('ocrNote');
  const fldMap = Object.fromEntries(cfg.fields.map((f) => [f.key, f.ar]));
  const missedList = cfg.parseFields
    .filter((p) => !found.has(p.key))
    .map((p) => fldMap[p.key] || p.key)
    .filter((n, i, arr) => arr.indexOf(n) === i);
  note.innerHTML = `<b>${t('emptyFill')}</b> ${missedList.join('، ') || '-'}`;
  note.classList.remove('hidden');
  const draft = readForm(cfg);
  saveDraft(typeKey, draft);
  $('formSection').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function runOCR() {
  if (!currentType) { toast(t('needType')); return; }
  if (!selectedImages.length) { toast(t('needImage')); return; }
  if (ocrBusy) return;
  ocrBusy = true;
  $('ocrBtn').disabled = true;
  showOcrBusy();
  try {
    if (typeof Tesseract === 'undefined') throw new Error('tesseract not loaded');
    const text = await extractAllImages();
    if (!text.trim()) { toast(t('ocrNoText')); return; }
    $('rawText').textContent = text;
    $('rawTextBox').classList.remove('hidden');
    const { results, found } = parseTextIntoForm(currentType, text);
    applyResults(currentType, results, found);
    toast(t('ocrDone'));
  } catch (err) {
    console.error(err);
    toast(t('ocrFail'));
  } finally {
    ocrBusy = false;
    hideOcrBusy();
    $('ocrBtn').disabled = selectedImages.length === 0;
  }
}

function renderGallery() {
  const g = $('gallery');
  g.innerHTML = '';
  selectedImages.forEach((img, i) => {
    const thumb = document.createElement('div');
    thumb.className = 'thumb';
    const im = document.createElement('img');
    im.src = URL.createObjectURL(img);
    im.alt = `${t('imgIndex')} ${i + 1}`;
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'rm';
    rm.textContent = '×';
    rm.addEventListener('click', (e) => {
      e.stopPropagation();
      selectedImages.splice(i, 1);
      renderGallery();
      $('ocrBtn').disabled = selectedImages.length === 0;
    });
    thumb.appendChild(im);
    thumb.appendChild(rm);
    g.appendChild(thumb);
  });
  $('ocrBtn').disabled = selectedImages.length === 0;
}

function bindEvents() {
  $('langToggle').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('report_lang', lang);
    applyLang();
  });

  const input = $('imgInput');
  $('pickBtn').addEventListener('click', () => {
    input.removeAttribute('capture');
    input.click();
  });
  $('cameraBtn').addEventListener('click', () => {
    input.setAttribute('capture', 'environment');
    input.click();
  });
  input.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((f) => {
      if (f && f.type.startsWith('image/') && selectedImages.length < 12) selectedImages.push(f);
    });
    renderGallery();
    e.target.value = '';
  });

  $('ocrBtn').addEventListener('click', runOCR);
  $('generateBtn').addEventListener('click', generateReport);
  $('copyBtn').addEventListener('click', () => {
    const txt = $('reportPreview').textContent.trim();
    if (txt) copyText(txt);
  });
  $('printBtn').addEventListener('click', () => window.print());
  $('clearBtn').addEventListener('click', () => {
    if (!confirm(t('clearConfirm'))) return;
    const all = loadJSON(DRAFT_KEY, {});
    delete all[currentType];
    localStorage.setItem(DRAFT_KEY, JSON.stringify(all));
    renderForm(currentType);
  });

  $('exportAllBtn').addEventListener('click', () => {
    const list = loadArchive();
    if (!list.length) return;
    const text = list.map((e, i) => `${'='.repeat(40)}\n#${list.length - i}\n${e.text}`).join('\n\n');
    blobDownload(text, 'archive_all.txt');
  });

  $('reportForm').addEventListener('input', () => {
    if (currentType) saveDraft(currentType, readForm(REPORTS[currentType]));
  });

  $('modalClose').addEventListener('click', closeModal);
  $('modal').addEventListener('click', (e) => { if (e.target === $('modal')) closeModal(); });
  $('modalCopy').addEventListener('click', () => copyText($('modalBody').textContent));
  $('modalDownload').addEventListener('click', () => {
    blobDownload($('modalBody').textContent, 'report_view.txt');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
}

bindEvents();
applyLang();
renderGallery();
renderTypeCards();
renderArchive();
