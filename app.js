(() => {
  'use strict';

  const STORAGE_KEY = 'yq_arch_draft_v6';
  const LANG_KEY = 'yq_arch_lang_v1';
  const SESSION_AUTH_KEY = 'yq_arch_editor_auth_v1';
  // SHA-256 hash of the admin passcode (plaintext never stored in source)
  const PASS_HASH = 'bdaadd9eae99e26d124bba7a8865ed5530f858bd97f9a0345f54e74e29d97e08';

  const I18N = {
    ar: {
      langSwitch: 'EN', langSwitchAria: 'Switch to English',
      copyPage: 'نسخ رابط الصفحة', copiedPage: 'تم نسخ رابط الصفحة',
      emailKind: 'البريد الإلكتروني', phoneKind: 'الهاتف / تواصل مباشر',
      copiedEmail: 'تم نسخ الإيميل', copiedPhone: 'تم نسخ رقم الهاتف',
      filterPrompts: 'Prompt', filterWorks: 'أعمالي', badgeNew: 'جديد',
      downloadMd: 'تحميل \u200E.md', viewCopy: 'عرض / نسخ', hideText: 'إخفاء النص',
      copyPrompt: 'نسخ البرومبت', copiedPrompt: 'تم نسخ البرومبت بالكامل',
      loadingMd: 'جاري تحميل البرومبت...', downloadedFile: (f) => `تم تحميل ${f}`,
      noMdContent: 'لا يوجد محتوى لملف \u200E.md',
      emptyPrompts: 'لا توجد برومبتات حالياً.', emptyWorks: 'لا توجد منشورات أعمال حالياً.',
      showLess: 'عرض أقل', morePrompts: (n) => `عرض المزيد من البرومبتات (${n})`,
      moreWorks: (n) => `عرض المزيد من الأعمال (${n})`, openProjectLink: 'المشروع ↗',
      photosCount: (n) => `${n} صور`, closeLightbox: 'إغلاق ✕',
      authTitle: 'دخول محرر YQ ARCH', authSub: 'أدخل كلمة المرور لفتح المحرر البصري',
      authSubmit: 'دخول', authCancel: 'إلغاء', authWrong: 'كلمة المرور غير صحيحة',
      authUnlocked: 'تم فتح المحرر', authLocked: 'تم قفل المحرر',
      editorTitle: 'محرر YQ ARCH', draftUnsaved: 'تغييرات غير مُصدَّرة (محفوظة بالمتصفح)',
      draftSynced: 'تعديل مباشر — انسخ JSON والصقه في GitHub',
      tabProfile: 'الهوية', tabSocials: 'السوشيال', tabPrompts: 'Prompt', tabWorks: 'أعمالي',
      addSocial: '+ إضافة حساب سوشيال', addPrompt: '+ إضافة برومبت جديد (صورة + ملف .md)',
      addWork: '+ إضافة منشور عمل (عدة صور + عنوان)',
      copyJson: 'نسخ JSON', pasteGithub: 'لصق في GitHub ↗', exportJson: 'تنزيل config.json',
      exportHtml: 'تصدير HTML مستقل', importJson: 'استيراد JSON', resetDraft: 'استعادة الأصل', lockEditor: 'قفل المحرر',
      hide: 'إخفاء', show: 'إظهار', del: 'حذف', uploadImg: 'رفع صورة', uploadMultiImgs: '+ رفع صور متعددة',
      addUrlBtn: 'إضافة', uploadMd: 'رفع ملف .md', uploadedImg: 'تم رفع الصورة',
      uploadedImgs: (n) => `تمت إضافة ${n} صور للمنشور`, uploadedMd: (f) => `تم رفع ${f}`,
      exportedJson: 'تم تنزيل config.json', copiedJson: 'تم نسخ JSON — الصقه الآن في GitHub',
      exportedHtml: 'تم تصدير index.html مستقل', importedJson: 'تم استيراد config.json',
      invalidJson: 'ملف JSON غير صالح', restored: 'تمت استعادة النسخة الأصلية', invalidImg: 'اختر صورة صالحة',
      featuredCheck: 'شارة «جديد»', lblPlatform: 'المنصة', lblVisibleName: 'الاسم الظاهر',
      lblHandle: 'المعرّف', lblUrl: 'الرابط', lblTitleAr: 'العنوان (عربي)', lblTitleEn: 'Title (English)',
      lblDescAr: 'الوصف (عربي)', lblDescEn: 'Description (English)', lblTag: 'وسم / أداة',
      lblPromptImg: 'صورة النتيجة', lblMdFile: 'ملف البرومبت (.md)', lblMdContent: 'محتوى ملف .md',
      lblCatAr: 'التصنيف (عربي)', lblCatEn: 'Category (English)', lblMetaAr: 'السنة / الموقع (عربي)',
      lblMetaEn: 'Year / City (EN)', lblWorkUrl: 'رابط خارجي (اختياري)', lblWorkImgs: 'صور المنشور (عدة صور)',
      profileAvatar: 'الصورة الشخصية', uploadAvatar: 'رفع صورة جديدة', remove: 'إزالة',
      lblName: 'الاسم', lblRoleAr: 'المسمى (عربي)', lblRoleEn: 'Role (English)',
      lblBioAr: 'النبذة (عربي)', lblBioEn: 'Bio (English)', lblEmail: 'الإيميل', lblPhone: 'رقم الهاتف',
      lblBrand: 'اسم البراند', lblDomain: 'النص الفرعي بالأعلى', lblFooter: 'نص الفوتر',
      toggleCadTitle: 'خلفية أدوات AutoCAD المتحركة', toggleCadDesc: 'نمط كثيف متحرك ومتفاعل مع المؤشر'
    },
    en: {
      langSwitch: 'عربي', langSwitchAria: 'التبديل إلى العربية',
      copyPage: 'Copy page link', copiedPage: 'Page link copied',
      emailKind: 'Email', phoneKind: 'Phone / Direct',
      copiedEmail: 'Email copied', copiedPhone: 'Phone number copied',
      filterPrompts: 'Prompt', filterWorks: 'Works', badgeNew: 'New',
      downloadMd: 'Download .md', viewCopy: 'View / Copy', hideText: 'Hide Text',
      copyPrompt: 'Copy Prompt', copiedPrompt: 'Full prompt copied',
      loadingMd: 'Loading prompt...', downloadedFile: (f) => `Downloaded ${f}`,
      noMdContent: 'No .md content available',
      emptyPrompts: 'No prompts available yet.', emptyWorks: 'No work posts available yet.',
      showLess: 'Show less', morePrompts: (n) => `Show more prompts (${n})`,
      moreWorks: (n) => `Show more works (${n})`, openProjectLink: 'View ↗',
      photosCount: (n) => `${n} photos`, closeLightbox: 'Close ✕',
      authTitle: 'YQ ARCH Editor Login', authSub: 'Enter passcode to unlock the visual editor',
      authSubmit: 'Unlock', authCancel: 'Cancel', authWrong: 'Incorrect passcode',
      authUnlocked: 'Editor unlocked', authLocked: 'Editor locked',
      editorTitle: 'YQ ARCH Editor', draftUnsaved: 'Unexported draft (saved in browser)',
      draftSynced: 'Live editing — copy JSON & paste on GitHub',
      tabProfile: 'Identity', tabSocials: 'Socials', tabPrompts: 'Prompt', tabWorks: 'Works',
      addSocial: '+ Add Social Account', addPrompt: '+ Add New Prompt (Image + .md)',
      addWork: '+ Add Work Post (Multiple Photos + Title)',
      copyJson: 'Copy JSON', pasteGithub: 'Paste on GitHub ↗', exportJson: 'Download config.json',
      exportHtml: 'Export Standalone HTML', importJson: 'Import JSON', resetDraft: 'Reset Draft', lockEditor: 'Lock Editor',
      hide: 'Hide', show: 'Show', del: 'Delete', uploadImg: 'Upload Image', uploadMultiImgs: '+ Upload Multiple Photos',
      addUrlBtn: 'Add', uploadMd: 'Upload .md', uploadedImg: 'Image uploaded',
      uploadedImgs: (n) => `Added ${n} photo(s)`, uploadedMd: (f) => `Loaded ${f}`,
      exportedJson: 'Downloaded config.json', copiedJson: 'JSON copied — paste it on GitHub',
      exportedHtml: 'Exported standalone index.html', importedJson: 'Imported config.json',
      invalidJson: 'Invalid JSON file', restored: 'Original config restored', invalidImg: 'Select a valid image',
      featuredCheck: '"New" badge', lblPlatform: 'Platform', lblVisibleName: 'Display Label',
      lblHandle: 'Handle', lblUrl: 'URL', lblTitleAr: 'Title (Arabic)', lblTitleEn: 'Title (English)',
      lblDescAr: 'Description (Arabic)', lblDescEn: 'Description (English)', lblTag: 'Tag / Tool',
      lblPromptImg: 'Result Image', lblMdFile: 'Prompt File (.md)', lblMdContent: '.md File Content',
      lblCatAr: 'Category (Arabic)', lblCatEn: 'Category (English)', lblMetaAr: 'Year / City (AR)',
      lblMetaEn: 'Year / City (EN)', lblWorkUrl: 'External Link (optional)', lblWorkImgs: 'Post Photos (multiple)',
      profileAvatar: 'Profile Portrait', uploadAvatar: 'Upload New Photo', remove: 'Remove',
      lblName: 'Name', lblRoleAr: 'Role (Arabic)', lblRoleEn: 'Role (English)',
      lblBioAr: 'Bio (Arabic)', lblBioEn: 'Bio (English)', lblEmail: 'Email', lblPhone: 'Phone Number',
      lblBrand: 'Brand Name', lblDomain: 'Topbar Subtitle', lblFooter: 'Footer Text',
      toggleCadTitle: 'Animated AutoCAD Pattern', toggleCadDesc: 'Dense cursor-reactive AutoCAD tools'
    }
  };

  const PLATFORM_CATALOG = {
    instagram: {
      name: 'Instagram',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ig3d-back" x1="14" y1="84" x2="84" y2="14" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#D45B00"/><stop offset="45%" stop-color="#B8004C"/><stop offset="100%" stop-color="#5118A8"/></linearGradient><linearGradient id="ig3d-main" x1="16" y1="80" x2="80" y2="16" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFD43B"/><stop offset="30%" stop-color="#FF731D"/><stop offset="62%" stop-color="#FF176B"/><stop offset="100%" stop-color="#8B2CFF"/></linearGradient><linearGradient id="ig3d-shine" x1="20" y1="12" x2="72" y2="54" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.55"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs><rect x="17" y="19" width="66" height="66" rx="20" stroke="url(#ig3d-back)" stroke-width="11"/><rect x="14" y="14" width="66" height="66" rx="20" stroke="url(#ig3d-main)" stroke-width="10"/><rect x="14" y="14" width="66" height="66" rx="20" stroke="url(#ig3d-shine)" stroke-width="3"/><circle cx="49" cy="49" r="16" stroke="url(#ig3d-back)" stroke-width="9"/><circle cx="47" cy="47" r="16" stroke="url(#ig3d-main)" stroke-width="8.5"/><circle cx="47" cy="47" r="16" stroke="url(#ig3d-shine)" stroke-width="2.2"/><circle cx="67.5" cy="28.5" r="5" fill="url(#ig3d-back)"/><circle cx="66.5" cy="27.5" r="4.8" fill="url(#ig3d-main)"/><circle cx="65.2" cy="26.2" r="1.6" fill="#FFF" fill-opacity="0.7"/></svg>`
    },
    behance: {
      name: 'Behance',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="be3d-back" x1="16" y1="16" x2="84" y2="86" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0039B8"/><stop offset="100%" stop-color="#001D66"/></linearGradient><linearGradient id="be3d-main" x1="14" y1="12" x2="80" y2="82" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#4B95FF"/><stop offset="48%" stop-color="#0057FF"/><stop offset="100%" stop-color="#0038B8"/></linearGradient><linearGradient id="be3d-gloss" x1="48" y1="10" x2="48" y2="48" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.42"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs><rect x="14" y="17" width="72" height="70" rx="21" fill="url(#be3d-back)"/><rect x="11" y="12" width="72" height="70" rx="21" fill="url(#be3d-main)"/><rect x="14" y="15" width="66" height="30" rx="16" fill="url(#be3d-gloss)"/><text x="47" y="57" text-anchor="middle" fill="#002375" fill-opacity="0.45" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="31" letter-spacing="-1">Bē</text><text x="46" y="55" text-anchor="middle" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="31" letter-spacing="-1">Bē</text></svg>`
    },
    linkedin: {
      name: 'LinkedIn',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="li3d-back" x1="16" y1="16" x2="84" y2="86" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#064587"/><stop offset="100%" stop-color="#042954"/></linearGradient><linearGradient id="li3d-main" x1="14" y1="12" x2="80" y2="82" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#48A6FF"/><stop offset="50%" stop-color="#0A66C2"/><stop offset="100%" stop-color="#064488"/></linearGradient><linearGradient id="li3d-gloss" x1="48" y1="12" x2="48" y2="48" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.4"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs><rect x="14" y="17" width="70" height="70" rx="20" fill="url(#li3d-back)"/><rect x="11" y="12" width="70" height="70" rx="20" fill="url(#li3d-main)"/><rect x="14" y="15" width="64" height="28" rx="15" fill="url(#li3d-gloss)"/><g transform="translate(1,2)" fill="#032852" fill-opacity="0.4"><circle cx="30" cy="31" r="5"/><rect x="25.5" y="40" width="9" height="27" rx="2.5"/><path d="M42 40h8.5v4c1.8-2.8 5-4.8 9.2-4.8 7 0 11.3 4.5 11.3 12.6V67h-9V53.5c0-3.8-1.8-6-5-6-3.3 0-6 2.3-6 6.2V67h-9V40z"/></g><g fill="#FFFFFF"><circle cx="30" cy="31" r="5"/><rect x="25.5" y="40" width="9" height="27" rx="2.5"/><path d="M42 40h8.5v4c1.8-2.8 5-4.8 9.2-4.8 7 0 11.3 4.5 11.3 12.6V67h-9V53.5c0-3.8-1.8-6-5-6-3.3 0-6 2.3-6 6.2V67h-9V40z"/></g></svg>`
    },
    whatsapp: {
      name: 'WhatsApp',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="wa3d-back" x1="18" y1="18" x2="84" y2="86" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#11783C"/><stop offset="100%" stop-color="#094D25"/></linearGradient><linearGradient id="wa3d-main" x1="18" y1="12" x2="78" y2="82" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#69F596"/><stop offset="52%" stop-color="#25D366"/><stop offset="100%" stop-color="#128C4A"/></linearGradient><linearGradient id="wa3d-gloss" x1="48" y1="12" x2="48" y2="46" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.45"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs><path d="M51 15C31.7 15 16 30.2 16 49c0 6.8 2 13.1 5.6 18.4L16 84l17.4-5.2A35.6 35.6 0 0 0 51 83c19.3 0 35-15.2 35-34S70.3 15 51 15z" fill="url(#wa3d-back)"/><path d="M48 12C28.7 12 13 27.2 13 46c0 6.8 2 13.1 5.6 18.4L13 81l17.4-5.2A35.6 35.6 0 0 0 48 80c19.3 0 35-15.2 35-34S67.3 12 48 12z" fill="url(#wa3d-main)"/><ellipse cx="48" cy="29" rx="25" ry="13" fill="url(#wa3d-gloss)"/><path d="M38.2 32.5c-1.2-2.6-2.4-2.7-3.6-2.7h-2.5c-1 0-2.6.4-4 1.9-1.4 1.5-5.2 5.1-5.2 12.4s5.3 14.4 6 15.4c.8 1 10.3 16.4 25.5 22.3 12.6 4.9 15.2 4 17.9 3.7 2.7-.3 8.8-3.6 10-7.1 1.2-3.5 1.2-6.5.9-7.1-.3-.6-1.3-1-2.8-1.7-1.5-.8-8.8-4.3-10.1-4.8-1.4-.5-2.4-.8-3.4.8-1 1.5-3.8 4.8-4.7 5.8-.9 1-1.7 1.1-3.2.4-1.5-.8-6.3-2.3-12-7.4-4.4-4-7.4-8.8-8.3-10.3-.9-1.5-.1-2.3.7-3 .7-.7 1.5-1.7 2.2-2.6.7-.9 1-1.5 1.5-2.5.5-1 .2-1.9-.1-2.6-.4-.8-3.2-7.9-4.5-10.9z" transform="scale(0.76) translate(9, 10)" fill="#FFFFFF"/></svg>`
    },
    facebook: {
      name: 'Facebook',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="fb3d-back" x1="18" y1="18" x2="84" y2="86" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#1357B8"/><stop offset="100%" stop-color="#082D6E"/></linearGradient><linearGradient id="fb3d-main" x1="20" y1="12" x2="76" y2="84" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#62ADFF"/><stop offset="48%" stop-color="#2882FF"/><stop offset="100%" stop-color="#125AD6"/></linearGradient><linearGradient id="fb3d-gloss" x1="48" y1="10" x2="48" y2="48" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.48"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs><circle cx="51" cy="51" r="36" fill="url(#fb3d-back)"/><circle cx="47" cy="47" r="36" fill="url(#fb3d-main)"/><ellipse cx="47" cy="27" rx="24" ry="13" fill="url(#fb3d-gloss)"/><path d="M52.8 82.5V52.8h10l1.6-11.6H52.8v-7.4c0-3.4 1-5.7 5.8-5.7h6.2V17.7c-1.1-.2-4.8-.5-9-.5-8.9 0-15 5.4-15 15.4v8.6H30.7v11.6h10.1v29.7h12z" fill="#111318"/></svg>`
    },
    youtube: { name: 'YouTube', svg: `<svg viewBox="0 0 96 96" fill="none"><rect x="11" y="24" width="76" height="54" rx="18" fill="#8C000E"/><rect x="8" y="19" width="76" height="54" rx="18" fill="#FF1E32"/><polygon points="38,32.5 60,45.5 38,58.5" fill="#FFFFFF"/></svg>` },
    tiktok: { name: 'TikTok', svg: `<svg viewBox="0 0 96 96" fill="none"><path d="M58 18v37.5a15.5 15.5 0 1 1-11.5-15v10.5a5.5 5.5 0 1 0 3.5 5V18h10a18 18 0 0 0 16 16v10.5A28 28 0 0 1 58 38" stroke="#FE2C55" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" transform="translate(3,3)"/><path d="M58 18v37.5a15.5 15.5 0 1 1-11.5-15v10.5a5.5 5.5 0 1 0 3.5 5V18h10a18 18 0 0 0 16 16v10.5A28 28 0 0 1 58 38" stroke="#25F4EE" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" transform="translate(-3,-2)"/><path d="M58 18v37.5a15.5 15.5 0 1 1-11.5-15v10.5a5.5 5.5 0 1 0 3.5 5V18h10a18 18 0 0 0 16 16v10.5A28 28 0 0 1 58 38" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>` },
    x: { name: 'X', svg: `<svg viewBox="0 0 96 96" fill="none"><rect x="14" y="17" width="70" height="70" rx="20" fill="#101012"/><rect x="11" y="12" width="70" height="70" rx="20" fill="#232327" stroke="rgba(237,230,216,0.28)" stroke-width="2"/><path d="M29 27h10l10 14 12-14h7L52 46l18 23H60L48 53 35 69h-7l17-20L29 27z" fill="#EDE6D8"/></svg>` },
    telegram: { name: 'Telegram', svg: `<svg viewBox="0 0 96 96" fill="none"><circle cx="51" cy="51" r="35" fill="#14699E"/><circle cx="47" cy="47" r="35" fill="#2AABEE"/><path d="M64 31L26 45.8c-2.6 1-2.6 2.5-.5 3.1l9.7 3 22.5-14.2c1.1-.7 2-.3 1.2.4L40.7 54.5l-.7 10.1c1 0 1.5-.5 2.1-1l5-4.8 10.3 7.6c1.9 1.1 3.3.5 3.8-1.8l6.8-32c.7-2.8-1.1-4-4-2.6z" fill="#FFFFFF"/></svg>` },
    website: { name: 'Website', svg: `<svg viewBox="0 0 96 96" fill="none"><circle cx="50" cy="50" r="34" fill="#7D1812"/><circle cx="46" cy="46" r="34" fill="#B3261E"/><circle cx="46" cy="46" r="22" stroke="#EDE6D8" stroke-width="4"/><path d="M24 46h44M46 24c7 6 7 38 0 44M46 24c-7 6-7 38 0 44" stroke="#EDE6D8" stroke-width="3.6"/></svg>` }
  };

  let baseConfig = null;
  let state = null;
  let lang = 'ar';
  let activeTabView = 'prompts';
  let promptsExpanded = false;
  let worksExpanded = false;
  let openMdIds = new Set();
  let mdCache = {};
  let workSlideIndex = {};
  let lightboxState = { images: [], index: 0, title: '' };
  let isEditorOpen = false;
  let hasLocalDraft = false;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);
  const t = (key) => I18N[lang][key];
  const loc = (arVal, enVal) => (lang === 'en' ? (enVal || arVal || '') : (arVal || enVal || ''));
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const padIndex = (n) => String(n).padStart(2, '0');
  const uid = (p) => `${p}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  function escapeHTML(str) {
    return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function sanitizeUrl(url) {
    const raw = String(url ?? '').trim();
    if (!raw) return '';
    if (/^(https?:\/\/|mailto:|tel:|\/|\.\/|#)/i.test(raw)) return raw;
    return 'https://' + raw;
  }

  function formatPhoneDisplay(phone) {
    const clean = String(phone ?? '').trim();
    if (/^\+9627\d{8}$/.test(clean.replace(/\s+/g, ''))) {
      const d = clean.replace(/\s+/g, '');
      return `${d.slice(0, 4)} ${d.slice(4, 6)} ${d.slice(6, 9)} ${d.slice(9)}`;
    }
    return clean;
  }

  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2500);
  }

  async function copyText(text, okMsg) {
    try { await navigator.clipboard.writeText(text); showToast(okMsg); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove(); showToast(okMsg);
    }
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // SHA-256 helper (WebCrypto with pure-JS fallback for non-HTTPS local preview)
  function sha256Fallback(ascii) {
    const rightRotate = (v, a) => (v >>> a) | (v << (32 - a));
    const maxWord = Math.pow(2, 32), words = [];
    let result = '', asciiBitLength = ascii.length * 8;
    const hash = [], k = [], isComposite = {};
    let primeCounter = 0;
    for (let cand = 2; primeCounter < 64; cand++) {
      if (!isComposite[cand]) {
        for (let i = 0; i < 313; i += cand) isComposite[i] = cand;
        hash[primeCounter] = (Math.pow(cand, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(cand, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) words[i >> 2] |= ascii.charCodeAt(i) << ((3 - i) % 4) * 8;
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, j += 16), oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i]
          + (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
        const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += ((b < 16) ? 0 : '') + b.toString(16);
    }
    return result;
  }

  async function sha256Hex(text) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
      }
    } catch {}
    return sha256Fallback(unescape(encodeURIComponent(text)));
  }

  function isSessionUnlocked() {
    try { return sessionStorage.getItem(SESSION_AUTH_KEY) === '1'; } catch { return false; }
  }

  function setSessionUnlocked(flag) {
    try {
      if (flag) sessionStorage.setItem(SESSION_AUTH_KEY, '1');
      else sessionStorage.removeItem(SESSION_AUTH_KEY);
    } catch {}
  }

  function normalizeConfig(cfg) {
    return {
      site: {
        brandName: cfg?.site?.brandName ?? 'YQ ARCH',
        domainLabel: cfg?.site?.domainLabel ?? 'yqarch.github.io',
        pageTitle: cfg?.site?.pageTitle ?? 'Yousef Qarqaz | YQ ARCH',
        pageTitleEn: cfg?.site?.pageTitleEn ?? 'Yousef Qarqaz | Architect — YQ ARCH',
        metaDescription: cfg?.site?.metaDescription ?? '',
        logo: cfg?.site?.logo ?? '',
        defaultLang: cfg?.site?.defaultLang === 'en' ? 'en' : 'ar',
        defaultTab: cfg?.site?.defaultTab === 'works' ? 'works' : 'prompts',
        cadPattern: cfg?.site?.cadPattern !== false,
        footerNote: cfg?.site?.footerNote ?? 'YQ ARCH — Yousef Qarqaz Architecture',
        footerNoteEn: cfg?.site?.footerNoteEn ?? 'YQ ARCH — Yousef Qarqaz Architecture'
      },
      profile: {
        name: cfg?.profile?.name ?? 'Yousef Qarqaz',
        title: cfg?.profile?.title ?? 'مهندس معماري · Architect',
        titleEn: cfg?.profile?.titleEn ?? 'Architect · Architectural Designer',
        bio: cfg?.profile?.bio ?? '',
        bioEn: cfg?.profile?.bioEn ?? '',
        handle: cfg?.profile?.handle ?? '@yq_arch',
        avatar: cfg?.profile?.avatar ?? '',
        avatarPopout: cfg?.profile?.avatarPopout === true,
        email: cfg?.profile?.email ?? '',
        phone: cfg?.profile?.phone ?? ''
      },
      socials: Array.isArray(cfg?.socials)
        ? cfg.socials.map((s) => ({
            id: s.id || uid('soc'),
            platform: PLATFORM_CATALOG[s.platform] ? s.platform : 'website',
            label: s.label ?? '', handle: s.handle ?? '', url: s.url ?? '',
            visible: s.visible !== false
          }))
        : [],
      promptsSection: {
        title: cfg?.promptsSection?.title ?? 'Prompt',
        titleEn: cfg?.promptsSection?.titleEn ?? 'Prompt',
        subtitle: cfg?.promptsSection?.subtitle ?? '',
        subtitleEn: cfg?.promptsSection?.subtitleEn ?? '',
        initialVisibleCount: Math.max(1, Number(cfg?.promptsSection?.initialVisibleCount) || 4),
        autoNumber: cfg?.promptsSection?.autoNumber !== false
      },
      prompts: Array.isArray(cfg?.prompts)
        ? cfg.prompts.map((p, idx, arr) => ({
            id: p.id || uid('prm'),
            number: p.number ?? padIndex(arr.length - idx),
            title: p.title ?? '', titleEn: p.titleEn ?? '',
            description: p.description ?? '', descriptionEn: p.descriptionEn ?? '',
            tag: p.tag ?? '', image: p.image ?? '',
            mdFileName: p.mdFileName ?? 'prompt.md', mdUrl: p.mdUrl ?? '', mdContent: p.mdContent ?? '',
            featured: Boolean(p.featured), visible: p.visible !== false
          }))
        : [],
      worksSection: {
        title: cfg?.worksSection?.title ?? 'أعمالي',
        titleEn: cfg?.worksSection?.titleEn ?? 'Selected Works',
        subtitle: cfg?.worksSection?.subtitle ?? '',
        subtitleEn: cfg?.worksSection?.subtitleEn ?? '',
        portfolioUrl: cfg?.worksSection?.portfolioUrl ?? '',
        portfolioLabel: cfg?.worksSection?.portfolioLabel ?? 'Behance',
        portfolioLabelEn: cfg?.worksSection?.portfolioLabelEn ?? 'Behance',
        initialVisibleCount: Math.max(1, Number(cfg?.worksSection?.initialVisibleCount) || 4),
        autoNumber: cfg?.worksSection?.autoNumber !== false
      },
      works: Array.isArray(cfg?.works)
        ? cfg.works.map((w, idx, arr) => ({
            id: w.id || uid('wrk'),
            number: w.number ?? padIndex(arr.length - idx),
            title: w.title ?? '', titleEn: w.titleEn ?? '',
            category: w.category ?? '', categoryEn: w.categoryEn ?? '',
            meta: w.meta ?? '', metaEn: w.metaEn ?? '',
            description: w.description ?? '', descriptionEn: w.descriptionEn ?? '',
            images: Array.isArray(w.images) ? w.images.filter(Boolean) : (w.image ? [w.image] : []),
            url: w.url ?? '', featured: Boolean(w.featured), visible: w.visible !== false
          }))
        : []
    };
  }

  async function resolvePromptMarkdown(prm) {
    if ((prm.mdContent || '').trim()) return prm.mdContent;
    if (mdCache[prm.id]) return mdCache[prm.id];
    if (prm.mdUrl) {
      try {
        const res = await fetch(prm.mdUrl, { cache: 'no-store' });
        if (res.ok) {
          const text = await res.text();
          mdCache[prm.id] = text;
          return text;
        }
      } catch {}
    }
    return '';
  }

  function applyLanguageDirection() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
  }

  function persistDraft() {
    hasLocalDraft = true;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    const status = $('draft-status');
    if (status) status.textContent = t('draftUnsaved');
  }

  /* ==========================================================================
     Interactive AutoCAD Ribbon Tools Animated Background
     ========================================================================== */

  const cadEngine = (() => {
    let canvas = null, ctx = null, w = 0, h = 0, dpr = 1, rafId = null, enabled = true;
    let pointer = { x: -999, y: -999, tx: -999, ty: -999, vx: 0, vy: 0, active: false };
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const TOOLS = ['move', 'rotate', 'trim', 'copy', 'mirror', 'fillet', 'stretch', 'scale', 'array', 'offset', 'explode', 'dimension', 'arc', 'align'];
    let particles = [];

    function seedParticles() {
      const cell = 78, cols = Math.max(6, Math.ceil(w / cell) + 1), rows = Math.max(6, Math.ceil(h / cell) + 1);
      const next = []; let idx = 0;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const angle = Math.random() * Math.PI * 2, speed = 0.045 + Math.random() * 0.095;
        next.push({
          tool: TOOLS[(idx + Math.floor(Math.random() * 3)) % TOOLS.length],
          x: (c + 0.15 + Math.random() * 0.7) * (w / cols), y: (r + 0.15 + Math.random() * 0.7) * (h / rows),
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, ix: 0, iy: 0,
          rot: (Math.random() - 0.5) * 0.8, vrot: (Math.random() - 0.5) * 0.0018, irot: 0, glow: 0,
          scale: 0.78 + Math.random() * 0.28, phase: Math.random() * Math.PI * 2,
          wobbleFreq: 0.00035 + Math.random() * 0.00055, wobbleAmp: 0.05 + Math.random() * 0.08
        });
        idx++;
      }
      particles = next;
    }

    function resize() {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = w, ph = h;
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0 || Math.abs(w - pw) > 120 || Math.abs(h - ph) > 120) seedParticles();
    }

    function drawCadTool(name, boneAlpha, redAlpha, glowAmt) {
      const bone = `rgba(237, 230, 216, ${Math.min(1, boneAlpha).toFixed(3)})`;
      const boneSoft = `rgba(237, 230, 216, ${Math.min(1, boneAlpha * 0.58).toFixed(3)})`;
      const activeRed = glowAmt > 0.25 ? `rgba(224, 62, 52, ${Math.min(1, redAlpha).toFixed(3)})` : `rgba(179, 38, 30, ${Math.min(1, redAlpha).toFixed(3)})`;
      ctx.lineWidth = 1.15 + glowAmt * 0.35; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = bone; ctx.fillStyle = bone;
      if (glowAmt > 0.06) { ctx.shadowColor = `rgba(237, 230, 216, ${(glowAmt * 0.55).toFixed(3)})`; ctx.shadowBlur = glowAmt * 11; }
      const setRed = () => { if (glowAmt > 0.06) ctx.shadowColor = `rgba(201, 48, 39, ${(glowAmt * 0.85).toFixed(3)})`; ctx.strokeStyle = activeRed; ctx.fillStyle = activeRed; };

      switch (name) {
        case 'move': ctx.beginPath(); ctx.moveTo(0,-3.5); ctx.lineTo(0,-8.5); ctx.moveTo(0,3.5); ctx.lineTo(0,8.5); ctx.moveTo(-3.5,0); ctx.lineTo(-8.5,0); ctx.moveTo(3.5,0); ctx.lineTo(8.5,0); ctx.moveTo(-2.2,-6.2); ctx.lineTo(0,-8.7); ctx.lineTo(2.2,-6.2); ctx.moveTo(-2.2,6.2); ctx.lineTo(0,8.7); ctx.lineTo(2.2,6.2); ctx.moveTo(-6.2,-2.2); ctx.lineTo(-8.7,0); ctx.lineTo(-6.2,2.2); ctx.moveTo(6.2,-2.2); ctx.lineTo(8.7,0); ctx.lineTo(6.2,2.2); ctx.stroke(); setRed(); ctx.strokeRect(-2,-2,4,4); break;
        case 'rotate': ctx.beginPath(); ctx.arc(0,0.5,7.2,-Math.PI*0.45,Math.PI*1.28); ctx.stroke(); setRed(); ctx.beginPath(); ctx.moveTo(-1.2,-9.2); ctx.lineTo(1.8,-6.7); ctx.lineTo(-1.6,-4.4); ctx.stroke(); break;
        case 'trim': ctx.beginPath(); ctx.moveTo(-9,0); ctx.lineTo(-0.8,0); ctx.stroke(); ctx.save(); ctx.setLineDash([2.2,2.2]); ctx.strokeStyle = boneSoft; ctx.beginPath(); ctx.moveTo(1.6,0); ctx.lineTo(9,0); ctx.stroke(); ctx.restore(); setRed(); ctx.beginPath(); ctx.moveTo(-3.2,7.8); ctx.lineTo(3.2,-7.8); ctx.stroke(); break;
        case 'copy': ctx.beginPath(); ctx.arc(-5,-4.8,3.3,0,Math.PI*2); ctx.stroke(); ctx.strokeStyle = boneSoft; ctx.beginPath(); ctx.arc(4.8,4.6,3.2,0,Math.PI*2); ctx.stroke(); ctx.strokeStyle = bone; ctx.beginPath(); ctx.arc(2.1,3.2,3.2,0,Math.PI*2); ctx.stroke(); setRed(); ctx.beginPath(); ctx.moveTo(-0.3,-5.5); ctx.quadraticCurveTo(5.8,-5.5,5.5,-0.5); ctx.moveTo(3.8,-2.3); ctx.lineTo(5.5,-0.2); ctx.lineTo(7.2,-2.3); ctx.stroke(); break;
        case 'mirror': ctx.beginPath(); ctx.moveTo(-2.5,-7.2); ctx.lineTo(-8.2,7.2); ctx.lineTo(-2.5,7.2); ctx.closePath(); ctx.stroke(); ctx.strokeStyle = boneSoft; ctx.beginPath(); ctx.moveTo(2.5,-7.2); ctx.lineTo(8.2,7.2); ctx.lineTo(2.5,7.2); ctx.closePath(); ctx.stroke(); setRed(); ctx.beginPath(); ctx.moveTo(0,-8.8); ctx.lineTo(0,8.8); ctx.stroke(); break;
        case 'fillet': ctx.beginPath(); ctx.moveTo(-7.5,7.5); ctx.lineTo(7.5,7.5); ctx.lineTo(7.5,-7.5); ctx.stroke(); setRed(); ctx.beginPath(); ctx.moveTo(-7.5,1.5); ctx.arc(1.5,1.5,9,Math.PI,Math.PI*1.5); ctx.stroke(); break;
        case 'stretch': ctx.beginPath(); ctx.moveTo(-7.5,-7); ctx.lineTo(-1,-7); ctx.lineTo(-1,7); ctx.lineTo(-7.5,7); ctx.closePath(); ctx.stroke(); ctx.strokeStyle = boneSoft; ctx.beginPath(); ctx.moveTo(-1,-7); ctx.lineTo(3.2,-7); ctx.lineTo(8.2,7); ctx.lineTo(-1,7); ctx.stroke(); setRed(); ctx.beginPath(); ctx.moveTo(-4.5,2.5); ctx.lineTo(3.5,2.5); ctx.moveTo(1.2,0.4); ctx.lineTo(3.8,2.5); ctx.lineTo(1.2,4.6); ctx.stroke(); break;
        case 'scale': ctx.strokeStyle = boneSoft; ctx.strokeRect(-7.5,-7.5,15,15); ctx.strokeStyle = bone; ctx.strokeRect(-7.5,0.5,7,7); setRed(); ctx.beginPath(); ctx.moveTo(0.8,-0.8); ctx.lineTo(5.6,-5.6); ctx.moveTo(2.8,-5.6); ctx.lineTo(5.6,-5.6); ctx.lineTo(5.6,-2.8); ctx.stroke(); break;
        case 'array': ctx.strokeRect(1.5,-7.5,6,6); ctx.strokeRect(-7.5,1.5,6,6); ctx.strokeRect(1.5,1.5,6,6); setRed(); ctx.strokeRect(-7.5,-7.5,6,6); break;
        case 'offset': ctx.beginPath(); ctx.moveTo(8,-2); ctx.lineTo(2.5,-2); ctx.lineTo(2.5,-5.2); ctx.arc(0,-5.2,2.5,0,Math.PI,true); ctx.lineTo(-2.5,-2); ctx.lineTo(-5.2,-2); ctx.arc(-5.2,1.2,3.2,-Math.PI/2,Math.PI/2,true); ctx.lineTo(8,4.4); ctx.stroke(); setRed(); ctx.beginPath(); ctx.moveTo(8,-4.6); ctx.lineTo(4.8,-4.6); ctx.arc(0,-5.2,4.8,0,Math.PI,true); ctx.lineTo(-5.2,-4.6); ctx.arc(-5.2,1.2,5.8,-Math.PI/2,Math.PI/2,true); ctx.lineTo(8,7); ctx.stroke(); break;
        case 'explode': ctx.strokeRect(-6.5,-2.5,8.5,8.5); ctx.strokeStyle = boneSoft; ctx.beginPath(); ctx.moveTo(-2,-7); ctx.lineTo(6.5,-7); ctx.lineTo(6.5,1.5); ctx.stroke(); setRed(); ctx.beginPath(); ctx.moveTo(-6.5,-2.5); ctx.lineTo(-2.5,-6.5); ctx.moveTo(2,-2.5); ctx.lineTo(6,-6.5); ctx.moveTo(2,6); ctx.lineTo(6,2); ctx.stroke(); break;
        case 'dimension': ctx.beginPath(); ctx.moveTo(-7.5,-7.5); ctx.lineTo(-7.5,7.5); ctx.moveTo(7.5,-7.5); ctx.lineTo(7.5,7.5); ctx.stroke(); setRed(); ctx.beginPath(); ctx.moveTo(-6.8,-2); ctx.lineTo(6.8,-2); ctx.moveTo(-4.4,-4.1); ctx.lineTo(-6.8,-2); ctx.lineTo(-4.4,0.1); ctx.moveTo(4.4,-4.1); ctx.lineTo(6.8,-2); ctx.lineTo(4.4,0.1); ctx.stroke(); break;
        case 'arc': ctx.beginPath(); ctx.arc(5,6,13,Math.PI*1.05,Math.PI*1.55); ctx.stroke(); setRed(); [Math.PI*1.05,Math.PI*1.3,Math.PI*1.55].forEach((a)=>{ ctx.beginPath(); ctx.arc(5+Math.cos(a)*13,6+Math.sin(a)*13,1.6,0,Math.PI*2); ctx.fill(); }); break;
        case 'align': ctx.strokeRect(-5.5,-7.2,6.5,5.2); ctx.strokeStyle = boneSoft; ctx.strokeRect(-5.5,1.2,13,6); setRed(); ctx.beginPath(); ctx.moveTo(-7.5,-8.5); ctx.lineTo(-7.5,8.5); ctx.stroke(); break;
      }
    }

    function drawFrame(time) {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      if (!enabled) return;
      if (pointer.active && !reducedMotion) {
        const nx = pointer.x + (pointer.tx - pointer.x) * 0.22, ny = pointer.y + (pointer.ty - pointer.y) * 0.22;
        pointer.vx = nx - pointer.x; pointer.vy = ny - pointer.y; pointer.x = nx; pointer.y = ny;
      } else { pointer.vx *= 0.85; pointer.vy *= 0.85; }
      const pad = 26, interactRadius = 185, snappedNear = [];
      for (const p of particles) {
        let targetGlow = 0;
        if (!reducedMotion) {
          if (pointer.active) {
            const dx = p.x - pointer.x, dy = p.y - pointer.y, dist = Math.hypot(dx, dy);
            if (dist < interactRadius) {
              const falloff = 1 - dist / interactRadius, strength = falloff * falloff;
              targetGlow = falloff;
              const push = dist > 1 ? (0.28 * strength) / dist : 0;
              p.ix += pointer.vx * 0.075 * strength + dx * push; p.iy += pointer.vy * 0.075 * strength + dy * push;
              p.irot += (pointer.vx * 0.00055 - pointer.vy * 0.00035) * strength;
              if (dist < 135) snappedNear.push({ x: p.x, y: p.y, dist, falloff });
            }
          }
          p.ix *= 0.92; p.iy *= 0.92; p.irot *= 0.93;
          p.glow += (targetGlow - p.glow) * (targetGlow > p.glow ? 0.22 : 0.055);
          const sway = Math.sin(time * p.wobbleFreq + p.phase) * p.wobbleAmp;
          p.x += p.vx - p.vy * sway + p.ix; p.y += p.vy + p.vx * sway + p.iy; p.rot += p.vrot + p.irot;
          if (p.x < -pad) p.x = w + pad; else if (p.x > w + pad) p.x = -pad;
          if (p.y < -pad) p.y = h + pad; else if (p.y > h + pad) p.y = -pad;
        }
        const wave = reducedMotion ? 0 : Math.sin(time * 0.0012 + p.phase) * 0.02, g = p.glow;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(p.scale + g * 0.24, p.scale + g * 0.24);
        drawCadTool(p.tool, 0.12 + wave + g * 0.56, 0.27 + wave * 1.4 + g * 0.68, g); ctx.restore();
      }
      if (pointer.active && !reducedMotion) {
        if (snappedNear.length > 0) {
          snappedNear.sort((a, b) => a.dist - b.dist);
          ctx.save(); ctx.setLineDash([3, 4]); ctx.lineWidth = 0.9;
          for (const node of snappedNear.slice(0, 2)) {
            ctx.strokeStyle = `rgba(179, 38, 30, ${(node.falloff * 0.34).toFixed(3)})`;
            ctx.beginPath(); ctx.moveTo(pointer.x, pointer.y); ctx.lineTo(node.x, node.y); ctx.stroke();
          }
          ctx.restore();
        }
        ctx.save();
        ctx.strokeStyle = 'rgba(237, 230, 216, 0.055)'; ctx.lineWidth = 1; ctx.setLineDash([4, 6]);
        ctx.beginPath(); ctx.moveTo(pointer.x, 0); ctx.lineTo(pointer.x, h); ctx.moveTo(0, pointer.y); ctx.lineTo(w, pointer.y); ctx.stroke();
        ctx.setLineDash([]); ctx.strokeStyle = 'rgba(224, 62, 52, 0.5)'; ctx.strokeRect(pointer.x - 4.5, pointer.y - 4.5, 9, 9);
        ctx.restore();
      }
    }

    function loop(time) { drawFrame(time); if (!reducedMotion && enabled) rafId = requestAnimationFrame(loop); }
    function setEnabled(flag) {
      enabled = Boolean(flag);
      const hud = $('cad-hud'); if (hud) hud.hidden = !enabled;
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      if (enabled && ctx) { drawFrame(performance.now()); if (!reducedMotion) rafId = requestAnimationFrame(loop); }
      else if (ctx) ctx.clearRect(0, 0, w, h);
    }
    function start(flag) {
      canvas = $('cad-bg'); if (!canvas) return;
      ctx = canvas.getContext('2d'); resize();
      window.addEventListener('resize', resize);
      window.addEventListener('pointermove', (ev) => {
        pointer.tx = ev.clientX; pointer.ty = ev.clientY;
        if (!pointer.active) { pointer.x = ev.clientX; pointer.y = ev.clientY; pointer.active = true; }
        const coords = $('cad-coords');
        if (coords) coords.textContent = `X:${(ev.clientX * 0.05).toFixed(2).padStart(6, '0')}  Y:${((h - ev.clientY) * 0.05).toFixed(2).padStart(6, '0')}  1:50`;
      });
      window.addEventListener('pointerleave', () => { pointer.active = false; });
      window.addEventListener('pointercancel', () => { pointer.active = false; });
      setEnabled(flag);
    }
    return { start, setEnabled };
  })();

  /* ==========================================================================
     Public Page Renderer
     ========================================================================== */

  function renderPage() {
    applyLanguageDirection();
    const { site, profile, socials, promptsSection, prompts, worksSection, works } = state;
    document.title = loc(site.pageTitle, site.pageTitleEn) || `${profile.name} | ${site.brandName}`;

    const logoWrap = $('brand-logo-wrap');
    if (site.logo) { logoWrap.innerHTML = `<img src="${escapeHTML(site.logo)}" alt="${escapeHTML(site.brandName)}">`; logoWrap.hidden = false; }
    else logoWrap.hidden = true;
    $('brand-wordmark').textContent = site.brandName || 'YQ ARCH';
    $('brand-sub').textContent = site.domainLabel || '';

    $('lang-toggle-btn').textContent = t('langSwitch');
    $('lang-toggle-btn').setAttribute('aria-label', t('langSwitchAria'));
    $('copy-page-btn').title = t('copyPage');
    $('copy-page-btn').setAttribute('aria-label', t('copyPage'));
    $('lightbox-close').textContent = t('closeLightbox');

    // Profile
    const avatarWrap = $('avatar-frame');
    avatarWrap.classList.toggle('is-popout', !!(profile.avatar && profile.avatarPopout));
    if (profile.avatar && profile.avatarPopout) {
      avatarWrap.innerHTML = `<span class="avatar-backdrop" aria-hidden="true"></span><span class="avatar-cutout"><img src="${escapeHTML(profile.avatar)}" alt="${escapeHTML(profile.name)}" id="profile-avatar-img"></span>`;
      $('profile-avatar-img').addEventListener('error', () => { avatarWrap.classList.remove('is-popout'); avatarWrap.innerHTML = '<div class="avatar-fallback">YQ</div>'; });
    } else if (profile.avatar) {
      avatarWrap.innerHTML = `<img src="${escapeHTML(profile.avatar)}" alt="${escapeHTML(profile.name)}" id="profile-avatar-img">`;
      $('profile-avatar-img').addEventListener('error', () => { avatarWrap.innerHTML = '<div class="avatar-fallback">YQ</div>'; });
    } else avatarWrap.innerHTML = '<div class="avatar-fallback">YQ</div>';

    $('profile-name').textContent = profile.name || '';
    const roleText = loc(profile.title, profile.titleEn);
    $('profile-role-text').textContent = roleText; $('profile-role').hidden = !roleText;
    const bioText = loc(profile.bio, profile.bioEn);
    $('profile-bio').textContent = bioText; $('profile-bio').hidden = !bioText;

    // Contact Strip
    const contactEl = $('contact-strip'), contactItems = [];
    if (profile.email) {
      contactItems.push(`<div class="contact-pill"><a class="contact-link" href="mailto:${escapeHTML(profile.email)}"><span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg></span><span class="contact-info"><span class="contact-kind">${escapeHTML(t('emailKind'))}</span><span class="contact-val">${escapeHTML(profile.email)}</span></span></a><button type="button" class="copy-mini" data-copy="${escapeHTML(profile.email)}" data-copy-msg="${escapeHTML(t('copiedEmail'))}" title="${escapeHTML(t('copiedEmail'))}" aria-label="${escapeHTML(t('copiedEmail'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button></div>`);
    }
    if (profile.phone) {
      contactItems.push(`<div class="contact-pill"><a class="contact-link" href="tel:${escapeHTML(profile.phone.replace(/\s+/g, ''))}"><span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span><span class="contact-info"><span class="contact-kind">${escapeHTML(t('phoneKind'))}</span><span class="contact-val">${escapeHTML(formatPhoneDisplay(profile.phone))}</span></span></a><button type="button" class="copy-mini" data-copy="${escapeHTML(profile.phone)}" data-copy-msg="${escapeHTML(t('copiedPhone'))}" title="${escapeHTML(t('copiedPhone'))}" aria-label="${escapeHTML(t('copiedPhone'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button></div>`);
    }
    contactEl.hidden = contactItems.length === 0; contactEl.innerHTML = contactItems.join('');

    // 3D Glowing Floating Social Cards
    const visibleSocials = socials.filter((s) => s.visible);
    const socialGrid = $('social-grid');
    socialGrid.hidden = visibleSocials.length === 0;
    socialGrid.innerHTML = visibleSocials.map((s) => {
      const icon = (PLATFORM_CATALOG[s.platform] || PLATFORM_CATALOG.website).svg;
      const href = sanitizeUrl(s.url) || '#';
      const targetAttr = (href.startsWith('mailto:') || href.startsWith('tel:')) ? '' : ' target="_blank" rel="noopener noreferrer"';
      return `<li><a class="social-card" data-platform="${escapeHTML(s.platform)}" href="${escapeHTML(href)}"${targetAttr}><span class="social-card-bg" aria-hidden="true"></span><span class="social-arrow" aria-hidden="true">↗</span><span class="social-icon-3d" aria-hidden="true">${icon}</span><span class="social-meta"><span class="social-label">${escapeHTML(s.label || PLATFORM_CATALOG[s.platform]?.name || '')}</span>${s.handle ? `<span class="social-handle">${escapeHTML(s.handle)}</span>` : ''}</span></a></li>`;
    }).join('');

    // 2-Tab Switcher
    const visiblePrompts = prompts.filter((p) => p.visible);
    const visibleWorks = works.filter((w) => w.visible);
    $('nav-prompts-label').textContent = t('filterPrompts');
    $('nav-works-label').textContent = t('filterWorks');
    $('nav-prompts-count').textContent = padIndex(visiblePrompts.length);
    $('nav-works-count').textContent = padIndex(visibleWorks.length);
    document.querySelectorAll('.section-nav-btn').forEach((btn) => {
      const act = btn.dataset.filter === activeTabView;
      btn.classList.toggle('is-active', act); btn.setAttribute('aria-pressed', String(act));
    });
    $('prompts-section').hidden = activeTabView !== 'prompts';
    $('works-section').hidden = activeTabView !== 'works';

    // Prompts
    $('prompts-title').textContent = loc(promptsSection.title, promptsSection.titleEn) || 'Prompt';
    const prmSub = loc(promptsSection.subtitle, promptsSection.subtitleEn);
    $('prompts-subtitle').textContent = prmSub; $('prompts-subtitle').hidden = !prmSub;
    $('prompts-count').textContent = padIndex(visiblePrompts.length);

    const promptGrid = $('prompts-grid'), initPrompts = Math.max(1, Number(promptsSection.initialVisibleCount) || 4);
    if (visiblePrompts.length === 0) {
      promptGrid.innerHTML = `<div class="empty-state">${escapeHTML(t('emptyPrompts'))}</div>`;
      $('prompts-expand-wrap').hidden = true;
    } else {
      promptGrid.innerHTML = visiblePrompts.map((p, idx) => {
        const numText = promptsSection.autoNumber ? padIndex(visiblePrompts.length - idx) : (p.number || padIndex(visiblePrompts.length - idx));
        const hideExtra = !promptsExpanded && idx >= initPrompts;
        const isOpen = openMdIds.has(p.id);
        const mdFileName = p.mdFileName || `prompt-${numText}.md`;
        const pTitle = loc(p.title, p.titleEn), pDesc = loc(p.description, p.descriptionEn);
        const mdBody = p.mdContent || mdCache[p.id] || '';
        return `
          <article class="prompt-card${hideExtra ? ' is-hidden-extra' : ''}" data-prompt-id="${escapeHTML(p.id)}">
            ${p.image ? `<div class="prompt-media" data-zoom-prompt="${escapeHTML(p.id)}"><img src="${escapeHTML(p.image)}" alt="${escapeHTML(pTitle)}" loading="lazy"><div class="prompt-media-overlay"></div><div class="prompt-media-badges"><span class="media-chip">#${escapeHTML(numText)}${p.tag ? ` · ${escapeHTML(p.tag)}` : ''}</span>${p.featured ? `<span class="media-chip is-new">${escapeHTML(t('badgeNew'))}</span>` : ''}</div></div>` : ''}
            <div class="prompt-body">
              <div class="prompt-head"><h3 class="prompt-title">${escapeHTML(pTitle || 'Prompt')}</h3>${pDesc ? `<p class="prompt-desc">${escapeHTML(pDesc)}</p>` : ''}</div>
              <div class="md-file-bar">
                <div class="md-file-meta"><span class="md-badge-icon">.md</span><span class="md-filename">${escapeHTML(mdFileName)}</span></div>
                <div class="md-actions">
                  <button type="button" class="btn-red" data-prompt-download="${escapeHTML(p.id)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg><span>${escapeHTML(t('downloadMd'))}</span></button>
                  <button type="button" class="btn-outline" data-prompt-toggle="${escapeHTML(p.id)}" aria-expanded="${isOpen}"><span>${escapeHTML(isOpen ? t('hideText') : t('viewCopy'))}</span></button>
                </div>
              </div>
              <div class="md-preview-box${isOpen ? ' is-open' : ''}"><div class="md-preview-top"><span class="md-preview-label">${escapeHTML(mdFileName)}</span><button type="button" class="mini-btn" data-prompt-copy="${escapeHTML(p.id)}">${escapeHTML(t('copyPrompt'))}</button></div><pre class="md-code">${escapeHTML(mdBody || t('loadingMd'))}</pre></div>
            </div>
          </article>`;
      }).join('');
      const rem = visiblePrompts.length - initPrompts;
      $('prompts-expand-wrap').hidden = rem <= 0;
      if (rem > 0) { $('prompts-expand-btn').setAttribute('aria-expanded', String(promptsExpanded)); $('prompts-expand-label').textContent = promptsExpanded ? t('showLess') : t('morePrompts')(rem); }
    }

    // Multi-Photo Works
    $('works-title').textContent = loc(worksSection.title, worksSection.titleEn) || t('filterWorks');
    const wrkSub = loc(worksSection.subtitle, worksSection.subtitleEn);
    $('works-subtitle').textContent = wrkSub; $('works-subtitle').hidden = !wrkSub;
    const portLink = $('works-portfolio-link');
    if (worksSection.portfolioUrl) { portLink.href = sanitizeUrl(worksSection.portfolioUrl); portLink.textContent = `${loc(worksSection.portfolioLabel, worksSection.portfolioLabelEn) || 'Behance'} ↗`; portLink.hidden = false; }
    else portLink.hidden = true;

    const worksList = $('works-list'), initWorks = Math.max(1, Number(worksSection.initialVisibleCount) || 4);
    if (visibleWorks.length === 0) {
      worksList.innerHTML = `<div class="empty-state">${escapeHTML(t('emptyWorks'))}</div>`;
      $('works-expand-wrap').hidden = true;
    } else {
      worksList.innerHTML = visibleWorks.map((w, idx) => {
        const numText = worksSection.autoNumber ? padIndex(visibleWorks.length - idx) : (w.number || padIndex(visibleWorks.length - idx));
        const hideExtra = !worksExpanded && idx >= initWorks;
        const wTitle = loc(w.title, w.titleEn), wCat = loc(w.category, w.categoryEn), wMeta = loc(w.meta, w.metaEn), wDesc = loc(w.description, w.descriptionEn);
        const imgs = w.images || [], activeIdx = Math.min(Math.max(0, workSlideIndex[w.id] || 0), Math.max(0, imgs.length - 1));
        workSlideIndex[w.id] = activeIdx;
        const extUrl = sanitizeUrl(w.url);
        return `
          <article class="work-post${hideExtra ? ' is-hidden-extra' : ''}" data-work-id="${escapeHTML(w.id)}">
            ${imgs.length > 0 ? `<div class="work-gallery"><div class="work-stage" data-zoom-work="${escapeHTML(w.id)}"><img src="${escapeHTML(imgs[activeIdx])}" alt="${escapeHTML(wTitle)}" loading="lazy"><div class="prompt-media-overlay"></div><div class="work-stage-badges"><span class="media-chip">#${escapeHTML(numText)}</span>${imgs.length > 1 ? `<span class="media-chip">${activeIdx + 1} / ${imgs.length}</span>` : ''}</div></div>${imgs.length > 1 ? `<button type="button" class="gallery-arrow is-prev" data-work-step="${escapeHTML(w.id)}" data-dir="-1" aria-label="Previous">‹</button><button type="button" class="gallery-arrow is-next" data-work-step="${escapeHTML(w.id)}" data-dir="1" aria-label="Next">›</button><div class="work-thumbs">${imgs.map((src, i) => `<button type="button" class="work-thumb-btn${i === activeIdx ? ' is-active' : ''}" data-work-thumb="${escapeHTML(w.id)}" data-thumb-idx="${i}" aria-label="Photo ${i + 1}"><img src="${escapeHTML(src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>` : ''}
            <div class="work-body"><div class="work-content"><h3 class="work-title">${escapeHTML(wTitle || 'Project')}</h3>${(wCat || wMeta || imgs.length > 1) ? `<div class="work-meta-row">${wCat ? `<span class="work-cat">${escapeHTML(wCat)}</span>` : ''}${wMeta ? `<span class="work-meta">${escapeHTML(wMeta)}</span>` : ''}${imgs.length > 1 ? `<span class="work-meta">· ${escapeHTML(t('photosCount')(imgs.length))}</span>` : ''}</div>` : ''}${wDesc ? `<p class="work-desc">${escapeHTML(wDesc)}</p>` : ''}</div>${extUrl ? `<a class="work-ext-btn" href="${escapeHTML(extUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t('openProjectLink'))}</a>` : ''}</div>
          </article>`;
      }).join('');
      const remW = visibleWorks.length - initWorks;
      $('works-expand-wrap').hidden = remW <= 0;
      if (remW > 0) { $('works-expand-btn').setAttribute('aria-expanded', String(worksExpanded)); $('works-expand-label').textContent = worksExpanded ? t('showLess') : t('moreWorks')(remW); }
    }

    $('footer-note').textContent = loc(site.footerNote, site.footerNoteEn) || 'YQ ARCH — Yousef Qarqaz Architecture';
    cadEngine.setEnabled(site.cadPattern !== false);
    updateEditorChromeLabels();
  }

  function updateEditorChromeLabels() {
    $('auth-title').textContent = t('authTitle');
    $('auth-sub').textContent = t('authSub');
    $('auth-submit-btn').textContent = t('authSubmit');
    $('auth-cancel-btn').textContent = t('authCancel');
    $('editor-title-heading').textContent = t('editorTitle');
    $('draft-status').textContent = hasLocalDraft ? t('draftUnsaved') : t('draftSynced');
    $('tab-btn-profile').textContent = t('tabProfile');
    $('tab-btn-socials').textContent = t('tabSocials');
    $('tab-btn-prompts').textContent = t('tabPrompts');
    $('tab-btn-works').textContent = t('tabWorks');
    $('add-social-btn').textContent = t('addSocial');
    $('add-prompt-btn').textContent = t('addPrompt');
    $('add-work-btn').textContent = t('addWork');
    $('copy-json-btn').textContent = t('copyJson');
    $('open-github-config').textContent = t('pasteGithub');
    $('export-json-btn').textContent = t('exportJson');
    $('export-html-btn').textContent = t('exportHtml');
    $('import-json-label').textContent = t('importJson');
    $('reset-draft-btn').textContent = t('resetDraft');
    $('lock-editor-btn').textContent = t('lockEditor');
    $('lbl-avatar').textContent = t('profileAvatar');
    $('lbl-upload-avatar').textContent = t('uploadAvatar');
    $('ed-avatar-remove').textContent = t('remove');
    $('lbl-name').textContent = t('lblName');
    $('lbl-role-ar').textContent = t('lblRoleAr');
    $('lbl-role-en').textContent = t('lblRoleEn');
    $('lbl-bio-ar').textContent = t('lblBioAr');
    $('lbl-bio-en').textContent = t('lblBioEn');
    $('lbl-email').textContent = t('lblEmail');
    $('lbl-phone').textContent = t('lblPhone');
    $('lbl-brand').textContent = t('lblBrand');
    $('lbl-domain').textContent = t('lblDomain');
    $('lbl-footer').textContent = t('lblFooter');
    $('lbl-cad-title').textContent = t('toggleCadTitle');
    $('lbl-cad-desc').textContent = t('toggleCadDesc');
  }

  /* ==========================================================================
     Password Gate Modal + Visual Editor Drawer
     ========================================================================== */

  function openAuthModal() {
    if (isSessionUnlocked()) { openEditor(); return; }
    $('auth-password').value = '';
    $('auth-error').textContent = '';
    $('auth-modal').classList.add('is-open');
    $('auth-modal').setAttribute('aria-hidden', 'false');
    setTimeout(() => $('auth-password').focus(), 60);
  }

  function closeAuthModal() {
    $('auth-modal').classList.remove('is-open');
    $('auth-modal').setAttribute('aria-hidden', 'true');
  }

  async function openEditor() {
    isEditorOpen = true;
    // Preload external .md files so editor shows current markdown content cleanly
    await Promise.all(state.prompts.map(async (p) => {
      if (!p.mdContent && p.mdUrl) {
        const text = await resolvePromptMarkdown(p);
        if (text) p.mdContent = text;
      }
    }));
    $('editor-drawer').classList.add('is-open');
    $('editor-backdrop').classList.add('is-open');
    $('editor-drawer').setAttribute('aria-hidden', 'false');
    renderEditorPanels();
  }

  function closeEditor() {
    isEditorOpen = false;
    $('editor-drawer').classList.remove('is-open');
    $('editor-backdrop').classList.remove('is-open');
    $('editor-drawer').setAttribute('aria-hidden', 'true');
  }

  function setActiveEditorTab(tab) {
    document.querySelectorAll('.editor-tab').forEach((btn) => {
      const act = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', act); btn.setAttribute('aria-selected', String(act));
    });
    document.querySelectorAll('.editor-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.panel === tab);
    });
  }

  function compressImageFile(file, opts) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) return reject(new Error('invalid'));
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
          if (opts.square) {
            const s = opts.size || 360; canvas.width = s; canvas.height = s;
            const m = Math.min(img.width, img.height);
            ctx.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s);
          } else {
            const maxW = opts.maxWidth || 900, ratio = Math.min(1, maxW / img.width);
            canvas.width = Math.round(img.width * ratio); canvas.height = Math.round(img.height * ratio);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          }
          resolve(canvas.toDataURL('image/jpeg', opts.quality || 0.8));
        };
        img.onerror = reject; img.src = reader.result;
      };
      reader.onerror = reject; reader.readAsDataURL(file);
    });
  }

  function renderEditorPanels() {
    $('ed-name').value = state.profile.name;
    $('ed-title').value = state.profile.title;
    $('ed-title-en').value = state.profile.titleEn;
    $('ed-bio').value = state.profile.bio;
    $('ed-bio-en').value = state.profile.bioEn;
    $('ed-email').value = state.profile.email;
    $('ed-phone').value = state.profile.phone;
    $('ed-brand').value = state.site.brandName;
    $('ed-domain').value = state.site.domainLabel;
    $('ed-footer-note').value = state.site.footerNote;
    $('ed-cad-pattern').checked = state.site.cadPattern !== false;
    $('ed-avatar-url').value = state.profile.avatar.startsWith('data:') ? '' : state.profile.avatar;
    $('ed-avatar-preview').innerHTML = state.profile.avatar
      ? `<img src="${escapeHTML(state.profile.avatar)}" alt="">`
      : '<div class="avatar-fallback" style="font-size:1rem">YQ</div>';
    renderSocialsEditor(); renderPromptsEditor(); renderWorksEditor();
  }

  function renderSocialsEditor() {
    const container = $('ed-socials-list');
    if (state.socials.length === 0) { container.innerHTML = '<div class="empty-state">—</div>'; return; }
    const opts = Object.entries(PLATFORM_CATALOG).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('');
    container.innerHTML = state.socials.map((s, idx) => `
      <div class="editor-item${s.visible ? '' : ' is-hidden-item'}" data-social-idx="${idx}">
        <div class="editor-item-head">
          <span class="editor-item-tag">${escapeHTML(s.label || s.platform)}</span>
          <div class="editor-item-actions">
            <button type="button" class="mini-btn is-neutral" data-soc-act="up" ${idx === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="mini-btn is-neutral" data-soc-act="down" ${idx === state.socials.length - 1 ? 'disabled' : ''}>↓</button>
            <button type="button" class="mini-btn is-neutral" data-soc-act="toggle">${escapeHTML(s.visible ? t('hide') : t('show'))}</button>
            <button type="button" class="mini-btn is-danger" data-soc-act="delete">${escapeHTML(t('del'))}</button>
          </div>
        </div>
        <div class="field-row">
          <div class="field-group"><label class="field-label">${escapeHTML(t('lblPlatform'))}</label><select class="field-select" data-soc-field="platform">${opts}</select></div>
          <div class="field-group"><label class="field-label">${escapeHTML(t('lblVisibleName'))}</label><input class="field-input" type="text" data-soc-field="label" value="${escapeHTML(s.label)}"></div>
        </div>
        <div class="field-row">
          <div class="field-group"><label class="field-label">${escapeHTML(t('lblHandle'))}</label><input class="field-input is-ltr" type="text" data-soc-field="handle" value="${escapeHTML(s.handle)}"></div>
          <div class="field-group"><label class="field-label">${escapeHTML(t('lblUrl'))}</label><input class="field-input is-ltr" type="url" data-soc-field="url" value="${escapeHTML(s.url)}"></div>
        </div>
      </div>`).join('');
    container.querySelectorAll('[data-social-idx]').forEach((card) => {
      card.querySelector('[data-soc-field="platform"]').value = state.socials[Number(card.dataset.socialIdx)].platform;
    });
  }

  function renderPromptsEditor() {
    const container = $('ed-prompts-list');
    if (state.prompts.length === 0) { container.innerHTML = `<div class="empty-state">${escapeHTML(t('emptyPrompts'))}</div>`; return; }
    container.innerHTML = state.prompts.map((p, idx) => `
      <div class="editor-item${p.visible ? '' : ' is-hidden-item'}" data-prompt-idx="${idx}">
        <div class="editor-item-head">
          <span class="editor-item-tag">Prompt #${padIndex(state.prompts.length - idx)}</span>
          <div class="editor-item-actions">
            <button type="button" class="mini-btn is-neutral" data-prm-act="up" ${idx === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="mini-btn is-neutral" data-prm-act="down" ${idx === state.prompts.length - 1 ? 'disabled' : ''}>↓</button>
            <button type="button" class="mini-btn is-neutral" data-prm-act="toggle">${escapeHTML(p.visible ? t('hide') : t('show'))}</button>
            <button type="button" class="mini-btn is-danger" data-prm-act="delete">${escapeHTML(t('del'))}</button>
          </div>
        </div>
        <div class="field-row">
          <div class="field-group"><label class="field-label">${escapeHTML(t('lblTitleAr'))}</label><input class="field-input" type="text" data-prm-field="title" value="${escapeHTML(p.title)}"></div>
          <div class="field-group"><label class="field-label">${escapeHTML(t('lblTitleEn'))}</label><input class="field-input is-ltr" type="text" data-prm-field="titleEn" value="${escapeHTML(p.titleEn)}"></div>
        </div>
        <div class="field-row">
          <div class="field-group"><label class="field-label">${escapeHTML(t('lblDescAr'))}</label><input class="field-input" type="text" data-prm-field="description" value="${escapeHTML(p.description)}"></div>
          <div class="field-group"><label class="field-label">${escapeHTML(t('lblDescEn'))}</label><input class="field-input is-ltr" type="text" data-prm-field="descriptionEn" value="${escapeHTML(p.descriptionEn)}"></div>
        </div>
        <div class="field-group"><label class="field-label">${escapeHTML(t('lblTag'))}</label><input class="field-input is-ltr" type="text" data-prm-field="tag" value="${escapeHTML(p.tag)}"></div>
        <div class="field-group">
          <label class="field-label">${escapeHTML(t('lblPromptImg'))}</label>
          <div class="upload-row">
            <label class="mini-btn" for="prm-img-${idx}" style="cursor:pointer">${escapeHTML(t('uploadImg'))}</label>
            <input type="file" id="prm-img-${idx}" data-prm-img-upload accept="image/*" hidden>
            <input class="field-input is-ltr" style="flex:1;min-width:140px" type="text" data-prm-field="image" value="${p.image.startsWith('data:') ? '' : escapeHTML(p.image)}" placeholder="${p.image.startsWith('data:') ? 'Image ready ✓' : 'Image URL'}">
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">${escapeHTML(t('lblMdFile'))}</label>
          <div class="upload-row">
            <label class="mini-btn" for="prm-md-${idx}" style="cursor:pointer">${escapeHTML(t('uploadMd'))}</label>
            <input type="file" id="prm-md-${idx}" data-prm-md-upload accept=".md,.txt,text/markdown,text/plain" hidden>
            <input class="field-input is-ltr" style="flex:1;min-width:140px" type="text" data-prm-field="mdFileName" value="${escapeHTML(p.mdFileName)}">
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">${escapeHTML(t('lblMdContent'))}</label>
          <textarea class="field-textarea is-ltr is-md" data-prm-field="mdContent">${escapeHTML(p.mdContent)}</textarea>
        </div>
        <div class="inline-checks"><label class="inline-check"><input type="checkbox" data-prm-field="featured"${p.featured ? ' checked' : ''}>${escapeHTML(t('featuredCheck'))}</label></div>
      </div>`).join('');
  }

  function renderWorksEditor() {
    const container = $('ed-works-list');
    if (state.works.length === 0) { container.innerHTML = `<div class="empty-state">${escapeHTML(t('emptyWorks'))}</div>`; return; }
    container.innerHTML = state.works.map((w, idx) => {
      const imgs = w.images || [];
      return `
        <div class="editor-item${w.visible ? '' : ' is-hidden-item'}" data-work-idx="${idx}">
          <div class="editor-item-head">
            <span class="editor-item-tag">Work #${padIndex(state.works.length - idx)} (${imgs.length})</span>
            <div class="editor-item-actions">
              <button type="button" class="mini-btn is-neutral" data-wrk-act="up" ${idx === 0 ? 'disabled' : ''}>↑</button>
              <button type="button" class="mini-btn is-neutral" data-wrk-act="down" ${idx === state.works.length - 1 ? 'disabled' : ''}>↓</button>
              <button type="button" class="mini-btn is-neutral" data-wrk-act="toggle">${escapeHTML(w.visible ? t('hide') : t('show'))}</button>
              <button type="button" class="mini-btn is-danger" data-wrk-act="delete">${escapeHTML(t('del'))}</button>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label">${escapeHTML(t('lblWorkImgs'))}</label>
            <div class="upload-row">
              <label class="mini-btn" for="wrk-imgs-${idx}" style="cursor:pointer">${escapeHTML(t('uploadMultiImgs'))}</label>
              <input type="file" id="wrk-imgs-${idx}" data-wrk-imgs-upload accept="image/*" multiple hidden>
              <input class="field-input is-ltr" style="flex:1;min-width:130px" type="url" data-wrk-url-input placeholder="https://... image URL">
              <button type="button" class="mini-btn is-neutral" data-wrk-add-url>${escapeHTML(t('addUrlBtn'))}</button>
            </div>
            ${imgs.length > 0 ? `<div class="ed-photos-grid">${imgs.map((src, pIdx) => `<div class="ed-photo-tile"><img src="${escapeHTML(src)}" alt=""><div class="ed-photo-controls"><button type="button" class="ed-photo-btn" data-wrk-photo-act="left" data-photo-idx="${pIdx}" ${pIdx === 0 ? 'disabled' : ''}>‹</button><button type="button" class="ed-photo-btn" data-wrk-photo-act="right" data-photo-idx="${pIdx}" ${pIdx === imgs.length - 1 ? 'disabled' : ''}>›</button><button type="button" class="ed-photo-btn" data-wrk-photo-act="del" data-photo-idx="${pIdx}">✕</button></div></div>`).join('')}</div>` : ''}
          </div>
          <div class="field-row">
            <div class="field-group"><label class="field-label">${escapeHTML(t('lblTitleAr'))}</label><input class="field-input" type="text" data-wrk-field="title" value="${escapeHTML(w.title)}"></div>
            <div class="field-group"><label class="field-label">${escapeHTML(t('lblTitleEn'))}</label><input class="field-input is-ltr" type="text" data-wrk-field="titleEn" value="${escapeHTML(w.titleEn)}"></div>
          </div>
          <div class="field-row">
            <div class="field-group"><label class="field-label">${escapeHTML(t('lblCatAr'))}</label><input class="field-input" type="text" data-wrk-field="category" value="${escapeHTML(w.category)}"></div>
            <div class="field-group"><label class="field-label">${escapeHTML(t('lblCatEn'))}</label><input class="field-input is-ltr" type="text" data-wrk-field="categoryEn" value="${escapeHTML(w.categoryEn)}"></div>
          </div>
          <div class="field-row">
            <div class="field-group"><label class="field-label">${escapeHTML(t('lblMetaAr'))}</label><input class="field-input" type="text" data-wrk-field="meta" value="${escapeHTML(w.meta)}"></div>
            <div class="field-group"><label class="field-label">${escapeHTML(t('lblMetaEn'))}</label><input class="field-input is-ltr" type="text" data-wrk-field="metaEn" value="${escapeHTML(w.metaEn)}"></div>
          </div>
          <div class="field-row">
            <div class="field-group"><label class="field-label">${escapeHTML(t('lblDescAr'))}</label><textarea class="field-textarea" data-wrk-field="description">${escapeHTML(w.description)}</textarea></div>
            <div class="field-group"><label class="field-label">${escapeHTML(t('lblDescEn'))}</label><textarea class="field-textarea is-ltr" data-wrk-field="descriptionEn">${escapeHTML(w.descriptionEn)}</textarea></div>
          </div>
          <div class="field-group"><label class="field-label">${escapeHTML(t('lblWorkUrl'))}</label><input class="field-input is-ltr" type="url" data-wrk-field="url" value="${escapeHTML(w.url)}"></div>
        </div>`;
    }).join('');
  }

  async function exportStandaloneHTML() {
    try {
      let cssText = $('app-styles') ? $('app-styles').textContent : '';
      let jsText = $('app-script') ? $('app-script').textContent : '';
      if (!cssText) { const r = await fetch('./styles.css', { cache: 'no-store' }); if (r.ok) cssText = await r.text(); }
      if (!jsText) { const r = await fetch('./app.js', { cache: 'no-store' }); if (r.ok) jsText = await r.text(); }
      const safeJson = JSON.stringify(state, null, 2).replace(/<\/script>/gi, '<\\/script>');
      const title = escapeHTML(state.site.pageTitle || 'Yousef Qarqaz | YQ ARCH');
      const desc = escapeHTML(state.site.metaDescription || state.profile.bio || '');
      const bodyMarkup = $('app-root').innerHTML
        .replace(/class="editor-drawer is-open"/g, 'class="editor-drawer"')
        .replace(/class="editor-backdrop is-open"/g, 'class="editor-backdrop"')
        .replace(/class="auth-modal is-open"/g, 'class="auth-modal"')
        .replace(/class="lightbox is-open"/g, 'class="lightbox"');
      const html = `<!DOCTYPE html>\n<html lang="${lang}" dir="${lang === 'en' ? 'ltr' : 'rtl'}">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>${title}</title>\n  <meta name="description" content="${desc}">\n  <meta name="theme-color" content="#1c1c1c">\n  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">\n  <style id="app-styles">${cssText}</style>\n</head>\n<body>\n  <canvas class="cad-bg-canvas" id="cad-bg" aria-hidden="true"></canvas>\n  <div class="cad-hud" id="cad-hud" aria-hidden="true"><span class="cad-hud-dot"></span><span>OSNAP</span><span id="cad-coords">X:000.00  Y:000.00  1:50</span></div>\n  <div id="app-root">${bodyMarkup}</div>\n  <script id="embedded-config" type="application/json">${safeJson}<\/script>\n  <script id="app-script">${jsText}<\/script>\n</body>\n</html>`;
      downloadFile('index.html', html, 'text/html;charset=utf-8');
      showToast(t('exportedHtml'));
    } catch { showToast(t('exportedJson')); }
  }

  /* ==========================================================================
     Lightbox
     ========================================================================== */

  function openLightbox(images, startIndex, title) {
    const valid = (images || []).filter(Boolean);
    if (valid.length === 0) return;
    lightboxState = { images: valid, index: Math.min(Math.max(0, startIndex || 0), valid.length - 1), title: title || '' };
    renderLightbox();
    $('lightbox').classList.add('is-open');
    $('lightbox').setAttribute('aria-hidden', 'false');
  }

  function renderLightbox() {
    const { images, index, title } = lightboxState;
    $('lightbox-img').src = images[index] || '';
    $('lightbox-title').textContent = title;
    const multi = images.length > 1;
    $('lightbox-prev').hidden = !multi; $('lightbox-next').hidden = !multi;
    $('lightbox-counter').textContent = multi ? `${index + 1} / ${images.length}` : '';
  }

  function stepLightbox(dir) {
    if (lightboxState.images.length <= 1) return;
    lightboxState.index = (lightboxState.index + dir + lightboxState.images.length) % lightboxState.images.length;
    renderLightbox();
  }

  function closeLightbox() {
    $('lightbox').classList.remove('is-open');
    $('lightbox').setAttribute('aria-hidden', 'true');
  }

  /* ==========================================================================
     Events & Secret 5-Tap Password Gate
     ========================================================================== */

  function bindEvents() {
    $('lang-toggle-btn').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; renderPage(); if (isEditorOpen) renderEditorPanels(); });
    $('contact-strip').addEventListener('click', (e) => { const btn = e.target.closest('[data-copy]'); if (btn) copyText(btn.dataset.copy, btn.dataset.copyMsg); });
    $('copy-page-btn').addEventListener('click', () => copyText(window.location.href.split('?')[0], t('copiedPage')));

    // Secret 5 quick taps on YQ ARCH logo/brand -> opens password modal
    let logoTaps = 0, logoTapTimer = null;
    document.querySelector('.topbar-brand').addEventListener('click', () => {
      logoTaps++;
      clearTimeout(logoTapTimer);
      if (logoTaps >= 5) {
        logoTaps = 0;
        openAuthModal();
      } else {
        logoTapTimer = setTimeout(() => { logoTaps = 0; }, 1800);
      }
    });

    // Password form submit (SHA-256 verification)
    $('auth-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = $('auth-password');
      const digest = await sha256Hex(input.value);
      if (digest === PASS_HASH) {
        setSessionUnlocked(true);
        closeAuthModal();
        showToast(t('authUnlocked'));
        openEditor();
      } else {
        $('auth-error').textContent = t('authWrong');
        const card = $('auth-form');
        card.classList.remove('is-shake');
        void card.offsetWidth;
        card.classList.add('is-shake');
        input.select();
      }
    });

    $('auth-close-btn').addEventListener('click', closeAuthModal);
    $('auth-cancel-btn').addEventListener('click', closeAuthModal);
    $('auth-modal').addEventListener('click', (e) => { if (e.target === $('auth-modal')) closeAuthModal(); });

    $('editor-close-btn').addEventListener('click', closeEditor);
    $('editor-backdrop').addEventListener('click', closeEditor);
    $('lock-editor-btn').addEventListener('click', () => {
      setSessionUnlocked(false);
      closeEditor();
      showToast(t('authLocked'));
    });

    document.querySelectorAll('.section-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => { activeTabView = btn.dataset.filter; renderPage(); });
    });

    // Prompts actions
    $('prompts-grid').addEventListener('click', async (e) => {
      const findP = (id) => state.prompts.find((p) => p.id === id);
      const dlBtn = e.target.closest('[data-prompt-download]');
      if (dlBtn) {
        const prm = findP(dlBtn.dataset.promptDownload); if (!prm) return;
        const fname = (prm.mdFileName || 'prompt.md').endsWith('.md') ? (prm.mdFileName || 'prompt.md') : `${prm.mdFileName}.md`;
        const content = await resolvePromptMarkdown(prm);
        if (content) { downloadFile(fname, content, 'text/markdown;charset=utf-8'); showToast(t('downloadedFile')(fname)); }
        else showToast(t('noMdContent'));
        return;
      }
      const toggleBtn = e.target.closest('[data-prompt-toggle]');
      if (toggleBtn) {
        const id = toggleBtn.dataset.promptToggle;
        if (openMdIds.has(id)) { openMdIds.delete(id); renderPage(); return; }
        openMdIds.add(id); renderPage();
        const prm = findP(id); if (prm) { await resolvePromptMarkdown(prm); renderPage(); }
        return;
      }
      const copyBtn = e.target.closest('[data-prompt-copy]');
      if (copyBtn) {
        const prm = findP(copyBtn.dataset.promptCopy); if (!prm) return;
        const content = await resolvePromptMarkdown(prm);
        if (content) copyText(content, t('copiedPrompt'));
        return;
      }
      const zoom = e.target.closest('[data-zoom-prompt]');
      if (zoom) { const prm = findP(zoom.dataset.zoomPrompt); if (prm?.image) openLightbox([prm.image], 0, loc(prm.title, prm.titleEn)); }
    });

    // Multi-Photo Works Gallery
    $('works-list').addEventListener('click', (e) => {
      const findW = (id) => state.works.find((w) => w.id === id);
      const stepBtn = e.target.closest('[data-work-step]');
      if (stepBtn) {
        const id = stepBtn.dataset.workStep, w = findW(id);
        if (!w || !w.images?.length) return;
        workSlideIndex[id] = ((workSlideIndex[id] || 0) + (Number(stepBtn.dataset.dir) || 1) + w.images.length) % w.images.length;
        renderPage(); return;
      }
      const thumbBtn = e.target.closest('[data-work-thumb]');
      if (thumbBtn) { workSlideIndex[thumbBtn.dataset.workThumb] = Number(thumbBtn.dataset.thumbIdx) || 0; renderPage(); return; }
      const stage = e.target.closest('[data-zoom-work]');
      if (stage) { const id = stage.dataset.zoomWork, w = findW(id); if (w?.images?.length) openLightbox(w.images, workSlideIndex[id] || 0, loc(w.title, w.titleEn)); }
    });

    $('prompts-expand-btn').addEventListener('click', () => { promptsExpanded = !promptsExpanded; renderPage(); });
    $('works-expand-btn').addEventListener('click', () => { worksExpanded = !worksExpanded; renderPage(); });

    $('lightbox-close').addEventListener('click', closeLightbox);
    $('lightbox-prev').addEventListener('click', () => stepLightbox(-1));
    $('lightbox-next').addEventListener('click', () => stepLightbox(1));
    $('lightbox').addEventListener('click', (e) => { if (e.target === $('lightbox')) closeLightbox(); });

    document.addEventListener('keydown', (e) => {
      if ($('lightbox').classList.contains('is-open')) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') stepLightbox(-1);
        else if (e.key === 'ArrowRight') stepLightbox(1);
      } else if (e.key === 'Escape') {
        if ($('auth-modal').classList.contains('is-open')) closeAuthModal();
        else if (isEditorOpen) closeEditor();
      }
    });

    // Editor tabs & fields
    document.querySelectorAll('.editor-tab').forEach((btn) => btn.addEventListener('click', () => setActiveEditorTab(btn.dataset.tab)));

    const bindField = (id, setter, ev = 'input') => $(id).addEventListener(ev, (e) => { setter(e.target); persistDraft(); renderPage(); });
    bindField('ed-name', (el) => { state.profile.name = el.value; });
    bindField('ed-title', (el) => { state.profile.title = el.value; });
    bindField('ed-title-en', (el) => { state.profile.titleEn = el.value; });
    bindField('ed-bio', (el) => { state.profile.bio = el.value; });
    bindField('ed-bio-en', (el) => { state.profile.bioEn = el.value; });
    bindField('ed-email', (el) => { state.profile.email = el.value.trim(); });
    bindField('ed-phone', (el) => { state.profile.phone = el.value.trim(); });
    bindField('ed-brand', (el) => { state.site.brandName = el.value; });
    bindField('ed-domain', (el) => { state.site.domainLabel = el.value; });
    bindField('ed-footer-note', (el) => { state.site.footerNote = el.value; state.site.footerNoteEn = el.value; });
    bindField('ed-cad-pattern', (el) => { state.site.cadPattern = el.checked; }, 'change');
    bindField('ed-avatar-url', (el) => {
      state.profile.avatar = el.value.trim();
      $('ed-avatar-preview').innerHTML = state.profile.avatar ? `<img src="${escapeHTML(state.profile.avatar)}" alt="">` : '<div class="avatar-fallback" style="font-size:1rem">YQ</div>';
    });

    $('ed-avatar-file').addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (f) { try { state.profile.avatar = await compressImageFile(f, { square: true, size: 360, quality: 0.85 }); persistDraft(); renderPage(); renderEditorPanels(); showToast(t('uploadedImg')); } catch { showToast(t('invalidImg')); } }
      e.target.value = '';
    });
    $('ed-avatar-remove').addEventListener('click', () => { state.profile.avatar = ''; persistDraft(); renderPage(); renderEditorPanels(); });

    $('add-social-btn').addEventListener('click', () => {
      state.socials.push({ id: uid('soc'), platform: 'instagram', label: 'Instagram', handle: '@yq_arch', url: 'https://instagram.com', visible: true });
      persistDraft(); renderPage(); renderSocialsEditor();
    });
    $('ed-socials-list').addEventListener('input', (e) => {
      const card = e.target.closest('[data-social-idx]'); if (!card) return;
      const idx = Number(card.dataset.socialIdx), field = e.target.dataset.socField;
      if (!field || !state.socials[idx]) return;
      state.socials[idx][field] = e.target.value;
      if (field === 'label') card.querySelector('.editor-item-tag').textContent = e.target.value || state.socials[idx].platform;
      persistDraft(); renderPage();
    });
    $('ed-socials-list').addEventListener('change', (e) => {
      const card = e.target.closest('[data-social-idx]'); if (!card) return;
      const idx = Number(card.dataset.socialIdx);
      if (e.target.dataset.socField === 'platform' && state.socials[idx]) {
        const prev = PLATFORM_CATALOG[state.socials[idx].platform]?.name;
        state.socials[idx].platform = e.target.value;
        if (!state.socials[idx].label || state.socials[idx].label === prev) state.socials[idx].label = PLATFORM_CATALOG[e.target.value]?.name || e.target.value;
        persistDraft(); renderPage(); renderSocialsEditor();
      }
    });
    $('ed-socials-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-soc-act]'); if (!btn) return;
      const idx = Number(btn.closest('[data-social-idx]').dataset.socialIdx), act = btn.dataset.socAct;
      if (act === 'up' && idx > 0) [state.socials[idx - 1], state.socials[idx]] = [state.socials[idx], state.socials[idx - 1]];
      else if (act === 'down' && idx < state.socials.length - 1) [state.socials[idx + 1], state.socials[idx]] = [state.socials[idx], state.socials[idx + 1]];
      else if (act === 'toggle') state.socials[idx].visible = !state.socials[idx].visible;
      else if (act === 'delete') state.socials.splice(idx, 1);
      persistDraft(); renderPage(); renderSocialsEditor();
    });

    $('add-prompt-btn').addEventListener('click', () => {
      const next = padIndex(state.prompts.length + 1);
      state.prompts.unshift({ id: uid('prm'), number: next, title: 'برومبت معماري جديد', titleEn: 'New Architectural Prompt', description: 'وصف مختصر', descriptionEn: 'Short summary', tag: 'AI Arch', image: '', mdFileName: `yq-prompt-${next}.md`, mdUrl: '', mdContent: '# Architectural Prompt\n\n```text\nWrite your prompt here...\n```', featured: true, visible: true });
      activeTabView = 'prompts'; persistDraft(); renderPage(); renderPromptsEditor();
    });
    $('ed-prompts-list').addEventListener('input', (e) => {
      const card = e.target.closest('[data-prompt-idx]'); if (!card || e.target.type === 'checkbox' || e.target.type === 'file') return;
      const idx = Number(card.dataset.promptIdx), field = e.target.dataset.prmField;
      if (!field || !state.prompts[idx]) return;
      state.prompts[idx][field] = e.target.value; persistDraft(); renderPage();
    });
    $('ed-prompts-list').addEventListener('change', async (e) => {
      const card = e.target.closest('[data-prompt-idx]'); if (!card) return;
      const idx = Number(card.dataset.promptIdx); if (!state.prompts[idx]) return;
      if (e.target.hasAttribute('data-prm-img-upload')) {
        const f = e.target.files?.[0];
        if (f) { try { state.prompts[idx].image = await compressImageFile(f, { square: false, maxWidth: 900, quality: 0.8 }); persistDraft(); renderPage(); renderPromptsEditor(); showToast(t('uploadedImg')); } catch { showToast(t('invalidImg')); } }
        e.target.value = '';
      } else if (e.target.hasAttribute('data-prm-md-upload')) {
        const f = e.target.files?.[0];
        if (f) {
          const r = new FileReader();
          r.onload = () => {
            state.prompts[idx].mdFileName = f.name.endsWith('.md') ? f.name : `${f.name.replace(/\.[^.]+$/, '')}.md`;
            state.prompts[idx].mdContent = String(r.result || '');
            persistDraft(); renderPage(); renderPromptsEditor(); showToast(t('uploadedMd')(state.prompts[idx].mdFileName));
          };
          r.readAsText(f);
        }
        e.target.value = '';
      } else if (e.target.type === 'checkbox' && e.target.dataset.prmField) {
        state.prompts[idx][e.target.dataset.prmField] = e.target.checked; persistDraft(); renderPage();
      }
    });
    $('ed-prompts-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-prm-act]'); if (!btn) return;
      const idx = Number(btn.closest('[data-prompt-idx]').dataset.promptIdx), act = btn.dataset.prmAct;
      if (act === 'up' && idx > 0) [state.prompts[idx - 1], state.prompts[idx]] = [state.prompts[idx], state.prompts[idx - 1]];
      else if (act === 'down' && idx < state.prompts.length - 1) [state.prompts[idx + 1], state.prompts[idx]] = [state.prompts[idx], state.prompts[idx + 1]];
      else if (act === 'toggle') state.prompts[idx].visible = !state.prompts[idx].visible;
      else if (act === 'delete') state.prompts.splice(idx, 1);
      persistDraft(); renderPage(); renderPromptsEditor();
    });

    $('add-work-btn').addEventListener('click', () => {
      const next = padIndex(state.works.length + 1);
      state.works.unshift({ id: uid('wrk'), number: next, title: 'مشروع معماري جديد', titleEn: 'New Architectural Project', category: 'عمارة سكنية', categoryEn: 'Residential', meta: '2026', metaEn: '2026', description: 'وصف مختصر', descriptionEn: 'Short overview', images: [], url: '', featured: false, visible: true });
      activeTabView = 'works'; persistDraft(); renderPage(); renderWorksEditor();
    });
    $('ed-works-list').addEventListener('input', (e) => {
      const card = e.target.closest('[data-work-idx]'); if (!card || e.target.type === 'file') return;
      const idx = Number(card.dataset.workIdx), field = e.target.dataset.wrkField;
      if (!field || !state.works[idx]) return;
      state.works[idx][field] = e.target.value; persistDraft(); renderPage();
    });
    $('ed-works-list').addEventListener('change', async (e) => {
      const card = e.target.closest('[data-work-idx]'); if (!card) return;
      const idx = Number(card.dataset.workIdx);
      if (e.target.hasAttribute('data-wrk-imgs-upload') && state.works[idx]) {
        let added = 0;
        for (const f of Array.from(e.target.files || [])) {
          try { state.works[idx].images.push(await compressImageFile(f, { square: false, maxWidth: 880, quality: 0.78 })); added++; } catch {}
        }
        if (added > 0) { persistDraft(); renderPage(); renderWorksEditor(); showToast(t('uploadedImgs')(added)); }
        e.target.value = '';
      }
    });
    $('ed-works-list').addEventListener('click', (e) => {
      const card = e.target.closest('[data-work-idx]'); if (!card) return;
      const idx = Number(card.dataset.workIdx), w = state.works[idx]; if (!w) return;
      if (e.target.closest('[data-wrk-add-url]')) {
        const inp = card.querySelector('[data-wrk-url-input]'), val = (inp?.value || '').trim();
        if (val) { w.images.push(val); inp.value = ''; persistDraft(); renderPage(); renderWorksEditor(); showToast(t('uploadedImg')); }
        return;
      }
      const pBtn = e.target.closest('[data-wrk-photo-act]');
      if (pBtn) {
        const pIdx = Number(pBtn.dataset.photoIdx), act = pBtn.dataset.wrkPhotoAct;
        if (act === 'left' && pIdx > 0) [w.images[pIdx - 1], w.images[pIdx]] = [w.images[pIdx], w.images[pIdx - 1]];
        else if (act === 'right' && pIdx < w.images.length - 1) [w.images[pIdx + 1], w.images[pIdx]] = [w.images[pIdx], w.images[pIdx + 1]];
        else if (act === 'del') w.images.splice(pIdx, 1);
        persistDraft(); renderPage(); renderWorksEditor(); return;
      }
      const btn = e.target.closest('[data-wrk-act]'); if (!btn) return;
      const act = btn.dataset.wrkAct;
      if (act === 'up' && idx > 0) [state.works[idx - 1], state.works[idx]] = [state.works[idx], state.works[idx - 1]];
      else if (act === 'down' && idx < state.works.length - 1) [state.works[idx + 1], state.works[idx]] = [state.works[idx], state.works[idx + 1]];
      else if (act === 'toggle') w.visible = !w.visible;
      else if (act === 'delete') state.works.splice(idx, 1);
      persistDraft(); renderPage(); renderWorksEditor();
    });

    $('copy-json-btn').addEventListener('click', () => copyText(JSON.stringify(state, null, 2), t('copiedJson')));
    $('export-json-btn').addEventListener('click', () => { downloadFile('config.json', JSON.stringify(state, null, 2), 'application/json;charset=utf-8'); showToast(t('exportedJson')); });
    $('export-html-btn').addEventListener('click', exportStandaloneHTML);
    $('import-json-input').addEventListener('change', (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { state = normalizeConfig(JSON.parse(r.result)); persistDraft(); renderPage(); renderEditorPanels(); showToast(t('importedJson')); } catch { showToast(t('invalidJson')); } };
      r.readAsText(f); e.target.value = '';
    });
    $('reset-draft-btn').addEventListener('click', () => {
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      hasLocalDraft = false; state = clone(baseConfig); renderPage(); renderEditorPanels(); showToast(t('restored'));
    });
  }

  async function init() {
    let loaded = null;
    try {
      if (window.location.protocol !== 'file:') {
        const res = await fetch('./config.json', { cache: 'no-store' });
        if (res.ok) loaded = await res.json();
      }
    } catch {}
    if (!loaded) {
      const emb = $('embedded-config');
      if (emb) try { loaded = JSON.parse(emb.textContent); } catch {}
    }
    baseConfig = normalizeConfig(loaded || {});
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) { state = normalizeConfig(JSON.parse(saved)); hasLocalDraft = true; }
      else state = clone(baseConfig);
    } catch { state = clone(baseConfig); }

    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get('lang') || '').toLowerCase();
    let savedLang = '';
    try { savedLang = localStorage.getItem(LANG_KEY) || ''; } catch {}
    if (urlLang === 'en' || urlLang === 'ar') lang = urlLang;
    else if (savedLang === 'en' || savedLang === 'ar') lang = savedLang;
    else lang = state.site.defaultLang || 'ar';

    const tabParam = (params.get('tab') || '').toLowerCase();
    if (tabParam === 'works' || tabParam === 'work') activeTabView = 'works';
    else if (tabParam === 'prompt' || tabParam === 'prompts') activeTabView = 'prompts';
    else activeTabView = state.site.defaultTab === 'works' ? 'works' : 'prompts';

    cadEngine.start(state.site.cadPattern !== false);
    renderPage();
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
