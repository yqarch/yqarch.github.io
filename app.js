(() => {
  'use strict';

  const LANG_KEY = 'yq_arch_lang_v1';

  const I18N = {
    ar: {
      langSwitch: 'EN',
      langSwitchAria: 'Switch to English',
      copyPage: 'نسخ رابط الصفحة',
      copiedPage: 'تم نسخ رابط الصفحة',
      emailKind: 'البريد الإلكتروني',
      phoneKind: 'الهاتف / تواصل مباشر',
      copiedEmail: 'تم نسخ الإيميل',
      copiedPhone: 'تم نسخ رقم الهاتف',
      filterPrompts: 'Prompt',
      filterWorks: 'أعمالي',
      badgeNew: 'جديد',
      downloadMd: 'تحميل .md',
      viewCopy: 'عرض / نسخ',
      hideText: 'إخفاء النص',
      copyPrompt: 'نسخ البرومبت',
      copiedPrompt: 'تم نسخ البرومبت بالكامل',
      loadingMd: 'جاري تحميل البرومبت...',
      downloadedFile: (f) => `تم تحميل ${f}`,
      noMdContent: 'لا يوجد محتوى لملف .md',
      emptyPrompts: 'لا توجد برومبتات حالياً.',
      emptyWorks: 'لا توجد منشورات أعمال حالياً.',
      showLess: 'عرض أقل',
      morePrompts: (n) => `عرض المزيد من البرومبتات (${n})`,
      moreWorks: (n) => `عرض المزيد من الأعمال (${n})`,
      openProjectLink: 'المشروع ↗',
      photosCount: (n) => `${n} صور`,
      closeLightbox: 'إغلاق ✕'
    },
    en: {
      langSwitch: 'عربي',
      langSwitchAria: 'التبديل إلى العربية',
      copyPage: 'Copy page link',
      copiedPage: 'Page link copied',
      emailKind: 'Email',
      phoneKind: 'Phone / Direct',
      copiedEmail: 'Email copied',
      copiedPhone: 'Phone number copied',
      filterPrompts: 'Prompt',
      filterWorks: 'Works',
      badgeNew: 'New',
      downloadMd: 'Download .md',
      viewCopy: 'View / Copy',
      hideText: 'Hide Text',
      copyPrompt: 'Copy Prompt',
      copiedPrompt: 'Full prompt copied',
      loadingMd: 'Loading prompt...',
      downloadedFile: (f) => `Downloaded ${f}`,
      noMdContent: 'No .md content available',
      emptyPrompts: 'No prompts available yet.',
      emptyWorks: 'No work posts available yet.',
      showLess: 'Show less',
      morePrompts: (n) => `Show more prompts (${n})`,
      moreWorks: (n) => `Show more works (${n})`,
      openProjectLink: 'View ↗',
      photosCount: (n) => `${n} photos`,
      closeLightbox: 'Close ✕'
    }
  };

  const PLATFORM_CATALOG = {
    instagram: {
      name: 'Instagram',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ig3d-back" x1="14" y1="84" x2="84" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#D45B00"/><stop offset="45%" stop-color="#B8004C"/><stop offset="100%" stop-color="#5118A8"/>
          </linearGradient>
          <linearGradient id="ig3d-main" x1="16" y1="80" x2="80" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFD43B"/><stop offset="30%" stop-color="#FF731D"/><stop offset="62%" stop-color="#FF176B"/><stop offset="100%" stop-color="#8B2CFF"/>
          </linearGradient>
          <linearGradient id="ig3d-shine" x1="20" y1="12" x2="72" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.55"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect x="17" y="19" width="66" height="66" rx="20" stroke="url(#ig3d-back)" stroke-width="11"/>
        <rect x="14" y="14" width="66" height="66" rx="20" stroke="url(#ig3d-main)" stroke-width="10"/>
        <rect x="14" y="14" width="66" height="66" rx="20" stroke="url(#ig3d-shine)" stroke-width="3"/>
        <circle cx="49" cy="49" r="16" stroke="url(#ig3d-back)" stroke-width="9"/>
        <circle cx="47" cy="47" r="16" stroke="url(#ig3d-main)" stroke-width="8.5"/>
        <circle cx="47" cy="47" r="16" stroke="url(#ig3d-shine)" stroke-width="2.2"/>
        <circle cx="67.5" cy="28.5" r="5" fill="url(#ig3d-back)"/>
        <circle cx="66.5" cy="27.5" r="4.8" fill="url(#ig3d-main)"/>
        <circle cx="65.2" cy="26.2" r="1.6" fill="#FFF" fill-opacity="0.7"/>
      </svg>`
    },
    behance: {
      name: 'Behance',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="be3d-back" x1="16" y1="16" x2="84" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#0039B8"/><stop offset="100%" stop-color="#001D66"/>
          </linearGradient>
          <linearGradient id="be3d-main" x1="14" y1="12" x2="80" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#4B95FF"/><stop offset="48%" stop-color="#0057FF"/><stop offset="100%" stop-color="#0038B8"/>
          </linearGradient>
          <linearGradient id="be3d-gloss" x1="48" y1="10" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.42"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect x="14" y="17" width="72" height="70" rx="21" fill="url(#be3d-back)"/>
        <rect x="11" y="12" width="72" height="70" rx="21" fill="url(#be3d-main)"/>
        <rect x="14" y="15" width="66" height="30" rx="16" fill="url(#be3d-gloss)"/>
        <text x="47" y="57" text-anchor="middle" fill="#002375" fill-opacity="0.45" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="31" letter-spacing="-1">Bē</text>
        <text x="46" y="55" text-anchor="middle" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="31" letter-spacing="-1">Bē</text>
      </svg>`
    },
    linkedin: {
      name: 'LinkedIn',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="li3d-back" x1="16" y1="16" x2="84" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#064587"/><stop offset="100%" stop-color="#042954"/>
          </linearGradient>
          <linearGradient id="li3d-main" x1="14" y1="12" x2="80" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#48A6FF"/><stop offset="50%" stop-color="#0A66C2"/><stop offset="100%" stop-color="#064488"/>
          </linearGradient>
          <linearGradient id="li3d-gloss" x1="48" y1="12" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.4"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect x="14" y="17" width="70" height="70" rx="20" fill="url(#li3d-back)"/>
        <rect x="11" y="12" width="70" height="70" rx="20" fill="url(#li3d-main)"/>
        <rect x="14" y="15" width="64" height="28" rx="15" fill="url(#li3d-gloss)"/>
        <g transform="translate(1,2)" fill="#032852" fill-opacity="0.4">
          <circle cx="30" cy="31" r="5"/><rect x="25.5" y="40" width="9" height="27" rx="2.5"/>
          <path d="M42 40h8.5v4c1.8-2.8 5-4.8 9.2-4.8 7 0 11.3 4.5 11.3 12.6V67h-9V53.5c0-3.8-1.8-6-5-6-3.3 0-6 2.3-6 6.2V67h-9V40z"/>
        </g>
        <g fill="#FFFFFF">
          <circle cx="30" cy="31" r="5"/><rect x="25.5" y="40" width="9" height="27" rx="2.5"/>
          <path d="M42 40h8.5v4c1.8-2.8 5-4.8 9.2-4.8 7 0 11.3 4.5 11.3 12.6V67h-9V53.5c0-3.8-1.8-6-5-6-3.3 0-6 2.3-6 6.2V67h-9V40z"/>
        </g>
      </svg>`
    },
    whatsapp: {
      name: 'WhatsApp',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="wa3d-back" x1="18" y1="18" x2="84" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#11783C"/><stop offset="100%" stop-color="#094D25"/>
          </linearGradient>
          <linearGradient id="wa3d-main" x1="18" y1="12" x2="78" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#69F596"/><stop offset="52%" stop-color="#25D366"/><stop offset="100%" stop-color="#128C4A"/>
          </linearGradient>
          <linearGradient id="wa3d-gloss" x1="48" y1="12" x2="48" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.45"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="M51 15C31.7 15 16 30.2 16 49c0 6.8 2 13.1 5.6 18.4L16 84l17.4-5.2A35.6 35.6 0 0 0 51 83c19.3 0 35-15.2 35-34S70.3 15 51 15z" fill="url(#wa3d-back)"/>
        <path d="M48 12C28.7 12 13 27.2 13 46c0 6.8 2 13.1 5.6 18.4L13 81l17.4-5.2A35.6 35.6 0 0 0 48 80c19.3 0 35-15.2 35-34S67.3 12 48 12z" fill="url(#wa3d-main)"/>
        <ellipse cx="48" cy="29" rx="25" ry="13" fill="url(#wa3d-gloss)"/>
        <path d="M38.2 32.5c-1.2-2.6-2.4-2.7-3.6-2.7h-2.5c-1 0-2.6.4-4 1.9-1.4 1.5-5.2 5.1-5.2 12.4s5.3 14.4 6 15.4c.8 1 10.3 16.4 25.5 22.3 12.6 4.9 15.2 4 17.9 3.7 2.7-.3 8.8-3.6 10-7.1 1.2-3.5 1.2-6.5.9-7.1-.3-.6-1.3-1-2.8-1.7-1.5-.8-8.8-4.3-10.1-4.8-1.4-.5-2.4-.8-3.4.8-1 1.5-3.8 4.8-4.7 5.8-.9 1-1.7 1.1-3.2.4-1.5-.8-6.3-2.3-12-7.4-4.4-4-7.4-8.8-8.3-10.3-.9-1.5-.1-2.3.7-3 .7-.7 1.5-1.7 2.2-2.6.7-.9 1-1.5 1.5-2.5.5-1 .2-1.9-.1-2.6-.4-.8-3.2-7.9-4.5-10.9z" transform="translate(2, 1) scale(0.76) translate(9, 10)" fill="#0A5429" fill-opacity="0.35"/>
        <path d="M38.2 32.5c-1.2-2.6-2.4-2.7-3.6-2.7h-2.5c-1 0-2.6.4-4 1.9-1.4 1.5-5.2 5.1-5.2 12.4s5.3 14.4 6 15.4c.8 1 10.3 16.4 25.5 22.3 12.6 4.9 15.2 4 17.9 3.7 2.7-.3 8.8-3.6 10-7.1 1.2-3.5 1.2-6.5.9-7.1-.3-.6-1.3-1-2.8-1.7-1.5-.8-8.8-4.3-10.1-4.8-1.4-.5-2.4-.8-3.4.8-1 1.5-3.8 4.8-4.7 5.8-.9 1-1.7 1.1-3.2.4-1.5-.8-6.3-2.3-12-7.4-4.4-4-7.4-8.8-8.3-10.3-.9-1.5-.1-2.3.7-3 .7-.7 1.5-1.7 2.2-2.6.7-.9 1-1.5 1.5-2.5.5-1 .2-1.9-.1-2.6-.4-.8-3.2-7.9-4.5-10.9z" transform="scale(0.76) translate(9, 10)" fill="#FFFFFF"/>
      </svg>`
    },
    facebook: {
      name: 'Facebook',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="fb3d-back" x1="18" y1="18" x2="84" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#1357B8"/><stop offset="100%" stop-color="#082D6E"/>
          </linearGradient>
          <linearGradient id="fb3d-main" x1="20" y1="12" x2="76" y2="84" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#62ADFF"/><stop offset="48%" stop-color="#2882FF"/><stop offset="100%" stop-color="#125AD6"/>
          </linearGradient>
          <linearGradient id="fb3d-gloss" x1="48" y1="10" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.48"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <circle cx="51" cy="51" r="36" fill="url(#fb3d-back)"/>
        <circle cx="47" cy="47" r="36" fill="url(#fb3d-main)"/>
        <ellipse cx="47" cy="27" rx="24" ry="13" fill="url(#fb3d-gloss)"/>
        <path d="M52.8 82.5V52.8h10l1.6-11.6H52.8v-7.4c0-3.4 1-5.7 5.8-5.7h6.2V17.7c-1.1-.2-4.8-.5-9-.5-8.9 0-15 5.4-15 15.4v8.6H30.7v11.6h10.1v29.7h12z" fill="#111318"/>
      </svg>`
    },
    youtube: {
      name: 'YouTube',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="yt3d-back" x1="14" y1="22" x2="86" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#B00014"/><stop offset="100%" stop-color="#6B000B"/>
          </linearGradient>
          <linearGradient id="yt3d-main" x1="14" y1="18" x2="82" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FF5463"/><stop offset="50%" stop-color="#FF1628"/><stop offset="100%" stop-color="#C20013"/>
          </linearGradient>
        </defs>
        <rect x="11" y="24" width="76" height="54" rx="18" fill="url(#yt3d-back)"/>
        <rect x="8" y="19" width="76" height="54" rx="18" fill="url(#yt3d-main)"/>
        <polygon points="38,32.5 60,45.5 38,58.5" fill="#FFFFFF"/>
      </svg>`
    },
    tiktok: {
      name: 'TikTok',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M58 18v37.5a15.5 15.5 0 1 1-11.5-15v10.5a5.5 5.5 0 1 0 3.5 5V18h10a18 18 0 0 0 16 16v10.5A28 28 0 0 1 58 38" stroke="#FE2C55" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" transform="translate(3, 3)"/>
        <path d="M58 18v37.5a15.5 15.5 0 1 1-11.5-15v10.5a5.5 5.5 0 1 0 3.5 5V18h10a18 18 0 0 0 16 16v10.5A28 28 0 0 1 58 38" stroke="#25F4EE" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" transform="translate(-3, -2)"/>
        <path d="M58 18v37.5a15.5 15.5 0 1 1-11.5-15v10.5a5.5 5.5 0 1 0 3.5 5V18h10a18 18 0 0 0 16 16v10.5A28 28 0 0 1 58 38" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    x: {
      name: 'X',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="17" width="70" height="70" rx="20" fill="#101012"/>
        <rect x="11" y="12" width="70" height="70" rx="20" fill="#232327" stroke="rgba(237,230,216,0.28)" stroke-width="2"/>
        <path d="M29 27h10l10 14 12-14h7L52 46l18 23H60L48 53 35 69h-7l17-20L29 27z" fill="#EDE6D8"/>
      </svg>`
    },
    telegram: {
      name: 'Telegram',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="51" cy="51" r="35" fill="#14699E"/>
        <circle cx="47" cy="47" r="35" fill="#2AABEE"/>
        <path d="M64 31L26 45.8c-2.6 1-2.6 2.5-.5 3.1l9.7 3 22.5-14.2c1.1-.7 2-.3 1.2.4L40.7 54.5l-.7 10.1c1 0 1.5-.5 2.1-1l5-4.8 10.3 7.6c1.9 1.1 3.3.5 3.8-1.8l6.8-32c.7-2.8-1.1-4-4-2.6z" fill="#FFFFFF"/>
      </svg>`
    },
    website: {
      name: 'Website',
      svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="34" fill="#7D1812"/>
        <circle cx="46" cy="46" r="34" fill="#B3261E"/>
        <circle cx="46" cy="46" r="22" stroke="#EDE6D8" stroke-width="4"/>
        <path d="M24 46h44M46 24c7 6 7 38 0 44M46 24c-7 6-7 38 0 44" stroke="#EDE6D8" stroke-width="3.6"/>
      </svg>`
    }
  };

  let state = null;
  let lang = 'ar';
  let activeTabView = 'prompts';
  let promptsExpanded = false;
  let worksExpanded = false;
  let openMdIds = new Set();
  let mdCache = {};
  let workSlideIndex = {};
  let lightboxState = { images: [], index: 0, title: '' };
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);
  const t = (key) => I18N[lang][key];
  const loc = (arVal, enVal) => (lang === 'en' ? (enVal || arVal || '') : (arVal || enVal || ''));
  const padIndex = (n) => String(n).padStart(2, '0');

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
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
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2400);
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(okMsg);
    }
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function resolvePromptMarkdown(prm) {
    if ((prm.mdContent || '').trim()) return prm.mdContent;
    if (mdCache[prm.id]) return mdCache[prm.id];
    if (prm.mdUrl) {
      const res = await fetch(prm.mdUrl, { cache: 'no-store' });
      if (res.ok) {
        const text = await res.text();
        mdCache[prm.id] = text;
        return text;
      }
    }
    return '';
  }

  function applyLanguageDirection() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
  }

  /* ==========================================================================
     Interactive AutoCAD Ribbon Tools Animated Background
     ========================================================================== */

  const cadEngine = (() => {
    let canvas = null;
    let ctx = null;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let rafId = null;
    let enabled = true;
    let pointer = { x: -999, y: -999, tx: -999, ty: -999, vx: 0, vy: 0, active: false };
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const TOOLS = ['move', 'rotate', 'trim', 'copy', 'mirror', 'fillet', 'stretch', 'scale', 'array', 'offset', 'explode', 'dimension', 'arc', 'align'];
    let particles = [];

    function seedParticles() {
      const cell = 78;
      const cols = Math.max(6, Math.ceil(w / cell) + 1);
      const rows = Math.max(6, Math.ceil(h / cell) + 1);
      const next = [];
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 0.045 + Math.random() * 0.095;
          next.push({
            tool: TOOLS[(idx + Math.floor(Math.random() * 3)) % TOOLS.length],
            x: (c + 0.15 + Math.random() * 0.7) * (w / cols),
            y: (r + 0.15 + Math.random() * 0.7) * (h / rows),
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            ix: 0, iy: 0,
            rot: (Math.random() - 0.5) * 0.8,
            vrot: (Math.random() - 0.5) * 0.0018,
            irot: 0, glow: 0,
            scale: 0.78 + Math.random() * 0.28,
            phase: Math.random() * Math.PI * 2,
            wobbleFreq: 0.00035 + Math.random() * 0.00055,
            wobbleAmp: 0.05 + Math.random() * 0.08
          });
          idx++;
        }
      }
      particles = next;
    }

    function resize() {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const prevW = w, prevH = h;
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0 || Math.abs(w - prevW) > 120 || Math.abs(h - prevH) > 120) seedParticles();
    }

    function drawCadTool(name, boneAlpha, redAlpha, glowAmt) {
      const bone = `rgba(237, 230, 216, ${Math.min(1, boneAlpha).toFixed(3)})`;
      const boneSoft = `rgba(237, 230, 216, ${Math.min(1, boneAlpha * 0.58).toFixed(3)})`;
      const activeRed = glowAmt > 0.25
        ? `rgba(224, 62, 52, ${Math.min(1, redAlpha).toFixed(3)})`
        : `rgba(179, 38, 30, ${Math.min(1, redAlpha).toFixed(3)})`;

      ctx.lineWidth = 1.15 + glowAmt * 0.35;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = bone;
      ctx.fillStyle = bone;
      if (glowAmt > 0.06) {
        ctx.shadowColor = `rgba(237, 230, 216, ${(glowAmt * 0.55).toFixed(3)})`;
        ctx.shadowBlur = glowAmt * 11;
      }
      const setRed = () => {
        if (glowAmt > 0.06) ctx.shadowColor = `rgba(201, 48, 39, ${(glowAmt * 0.85).toFixed(3)})`;
        ctx.strokeStyle = activeRed;
        ctx.fillStyle = activeRed;
      };

      switch (name) {
        case 'move':
          ctx.beginPath();
          ctx.moveTo(0, -3.5); ctx.lineTo(0, -8.5); ctx.moveTo(0, 3.5); ctx.lineTo(0, 8.5);
          ctx.moveTo(-3.5, 0); ctx.lineTo(-8.5, 0); ctx.moveTo(3.5, 0); ctx.lineTo(8.5, 0);
          ctx.moveTo(-2.2, -6.2); ctx.lineTo(0, -8.7); ctx.lineTo(2.2, -6.2);
          ctx.moveTo(-2.2, 6.2); ctx.lineTo(0, 8.7); ctx.lineTo(2.2, 6.2);
          ctx.moveTo(-6.2, -2.2); ctx.lineTo(-8.7, 0); ctx.lineTo(-6.2, 2.2);
          ctx.moveTo(6.2, -2.2); ctx.lineTo(8.7, 0); ctx.lineTo(6.2, 2.2);
          ctx.stroke(); setRed(); ctx.strokeRect(-2, -2, 4, 4); break;
        case 'rotate':
          ctx.beginPath(); ctx.arc(0, 0.5, 7.2, -Math.PI * 0.45, Math.PI * 1.28); ctx.stroke();
          setRed(); ctx.beginPath(); ctx.moveTo(-1.2, -9.2); ctx.lineTo(1.8, -6.7); ctx.lineTo(-1.6, -4.4); ctx.stroke(); break;
        case 'trim':
          ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(-0.8, 0); ctx.stroke();
          ctx.save(); ctx.setLineDash([2.2, 2.2]); ctx.strokeStyle = boneSoft;
          ctx.beginPath(); ctx.moveTo(1.6, 0); ctx.lineTo(9, 0); ctx.stroke(); ctx.restore();
          setRed(); ctx.beginPath(); ctx.moveTo(-3.2, 7.8); ctx.lineTo(3.2, -7.8); ctx.stroke(); break;
        case 'copy':
          ctx.beginPath(); ctx.arc(-5, -4.8, 3.3, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = boneSoft; ctx.beginPath(); ctx.arc(4.8, 4.6, 3.2, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = bone; ctx.beginPath(); ctx.arc(2.1, 3.2, 3.2, 0, Math.PI * 2); ctx.stroke();
          setRed(); ctx.beginPath(); ctx.moveTo(-0.3, -5.5); ctx.quadraticCurveTo(5.8, -5.5, 5.5, -0.5);
          ctx.moveTo(3.8, -2.3); ctx.lineTo(5.5, -0.2); ctx.lineTo(7.2, -2.3); ctx.stroke(); break;
        case 'mirror':
          ctx.beginPath(); ctx.moveTo(-2.5, -7.2); ctx.lineTo(-8.2, 7.2); ctx.lineTo(-2.5, 7.2); ctx.closePath(); ctx.stroke();
          ctx.strokeStyle = boneSoft; ctx.beginPath(); ctx.moveTo(2.5, -7.2); ctx.lineTo(8.2, 7.2); ctx.lineTo(2.5, 7.2); ctx.closePath(); ctx.stroke();
          setRed(); ctx.beginPath(); ctx.moveTo(0, -8.8); ctx.lineTo(0, 8.8); ctx.stroke(); break;
        case 'fillet':
          ctx.beginPath(); ctx.moveTo(-7.5, 7.5); ctx.lineTo(7.5, 7.5); ctx.lineTo(7.5, -7.5); ctx.stroke();
          setRed(); ctx.beginPath(); ctx.moveTo(-7.5, 1.5); ctx.arc(1.5, 1.5, 9, Math.PI, Math.PI * 1.5); ctx.stroke(); break;
        case 'stretch':
          ctx.beginPath(); ctx.moveTo(-7.5, -7); ctx.lineTo(-1, -7); ctx.lineTo(-1, 7); ctx.lineTo(-7.5, 7); ctx.closePath(); ctx.stroke();
          ctx.strokeStyle = boneSoft; ctx.beginPath(); ctx.moveTo(-1, -7); ctx.lineTo(3.2, -7); ctx.lineTo(8.2, 7); ctx.lineTo(-1, 7); ctx.stroke();
          setRed(); ctx.beginPath(); ctx.moveTo(-4.5, 2.5); ctx.lineTo(3.5, 2.5); ctx.moveTo(1.2, 0.4); ctx.lineTo(3.8, 2.5); ctx.lineTo(1.2, 4.6); ctx.stroke(); break;
        case 'scale':
          ctx.strokeStyle = boneSoft; ctx.strokeRect(-7.5, -7.5, 15, 15);
          ctx.strokeStyle = bone; ctx.strokeRect(-7.5, 0.5, 7, 7);
          setRed(); ctx.beginPath(); ctx.moveTo(0.8, -0.8); ctx.lineTo(5.6, -5.6); ctx.moveTo(2.8, -5.6); ctx.lineTo(5.6, -5.6); ctx.lineTo(5.6, -2.8); ctx.stroke(); break;
        case 'array':
          ctx.strokeRect(1.5, -7.5, 6, 6); ctx.strokeRect(-7.5, 1.5, 6, 6); ctx.strokeRect(1.5, 1.5, 6, 6);
          setRed(); ctx.strokeRect(-7.5, -7.5, 6, 6); break;
        case 'offset':
          ctx.beginPath(); ctx.moveTo(8, -2); ctx.lineTo(2.5, -2); ctx.lineTo(2.5, -5.2); ctx.arc(0, -5.2, 2.5, 0, Math.PI, true);
          ctx.lineTo(-2.5, -2); ctx.lineTo(-5.2, -2); ctx.arc(-5.2, 1.2, 3.2, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(8, 4.4); ctx.stroke();
          setRed(); ctx.beginPath(); ctx.moveTo(8, -4.6); ctx.lineTo(4.8, -4.6); ctx.arc(0, -5.2, 4.8, 0, Math.PI, true);
          ctx.lineTo(-5.2, -4.6); ctx.arc(-5.2, 1.2, 5.8, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(8, 7); ctx.stroke(); break;
        case 'explode':
          ctx.strokeRect(-6.5, -2.5, 8.5, 8.5);
          ctx.strokeStyle = boneSoft; ctx.beginPath(); ctx.moveTo(-2, -7); ctx.lineTo(6.5, -7); ctx.lineTo(6.5, 1.5); ctx.stroke();
          setRed(); ctx.beginPath(); ctx.moveTo(-6.5, -2.5); ctx.lineTo(-2.5, -6.5); ctx.moveTo(2, -2.5); ctx.lineTo(6, -6.5); ctx.moveTo(2, 6); ctx.lineTo(6, 2); ctx.stroke(); break;
        case 'dimension':
          ctx.beginPath(); ctx.moveTo(-7.5, -7.5); ctx.lineTo(-7.5, 7.5); ctx.moveTo(7.5, -7.5); ctx.lineTo(7.5, 7.5); ctx.stroke();
          setRed(); ctx.beginPath(); ctx.moveTo(-6.8, -2); ctx.lineTo(6.8, -2);
          ctx.moveTo(-4.4, -4.1); ctx.lineTo(-6.8, -2); ctx.lineTo(-4.4, 0.1);
          ctx.moveTo(4.4, -4.1); ctx.lineTo(6.8, -2); ctx.lineTo(4.4, 0.1); ctx.stroke(); break;
        case 'arc':
          ctx.beginPath(); ctx.arc(5, 6, 13, Math.PI * 1.05, Math.PI * 1.55); ctx.stroke();
          setRed(); [Math.PI * 1.05, Math.PI * 1.3, Math.PI * 1.55].forEach((a) => { ctx.beginPath(); ctx.arc(5 + Math.cos(a) * 13, 6 + Math.sin(a) * 13, 1.6, 0, Math.PI * 2); ctx.fill(); }); break;
        case 'align':
          ctx.strokeRect(-5.5, -7.2, 6.5, 5.2); ctx.strokeStyle = boneSoft; ctx.strokeRect(-5.5, 1.2, 13, 6);
          setRed(); ctx.beginPath(); ctx.moveTo(-7.5, -8.5); ctx.lineTo(-7.5, 8.5); ctx.stroke(); break;
      }
    }

    function drawFrame(time) {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      if (!enabled) return;

      if (pointer.active && !reducedMotion) {
        const nx = pointer.x + (pointer.tx - pointer.x) * 0.22;
        const ny = pointer.y + (pointer.ty - pointer.y) * 0.22;
        pointer.vx = nx - pointer.x; pointer.vy = ny - pointer.y;
        pointer.x = nx; pointer.y = ny;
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
              p.ix += pointer.vx * 0.075 * strength + dx * push;
              p.iy += pointer.vy * 0.075 * strength + dy * push;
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
        const wave = reducedMotion ? 0 : Math.sin(time * 0.0012 + p.phase) * 0.02;
        const g = p.glow;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(p.scale + g * 0.24, p.scale + g * 0.24);
        drawCadTool(p.tool, 0.12 + wave + g * 0.56, 0.27 + wave * 1.4 + g * 0.68, g);
        ctx.restore();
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

    function start(flag) {
      enabled = Boolean(flag);
      canvas = $('cad-bg');
      const hud = $('cad-hud');
      if (hud) hud.hidden = !enabled;
      if (!canvas || !enabled) return;
      ctx = canvas.getContext('2d');
      resize();
      window.addEventListener('resize', resize);
      window.addEventListener('pointermove', (ev) => {
        pointer.tx = ev.clientX; pointer.ty = ev.clientY;
        if (!pointer.active) { pointer.x = ev.clientX; pointer.y = ev.clientY; pointer.active = true; }
        const coords = $('cad-coords');
        if (coords) coords.textContent = `X:${(ev.clientX * 0.05).toFixed(2).padStart(6, '0')}  Y:${((h - ev.clientY) * 0.05).toFixed(2).padStart(6, '0')}  1:50`;
      });
      window.addEventListener('pointerleave', () => { pointer.active = false; });
      window.addEventListener('pointercancel', () => { pointer.active = false; });
      drawFrame(performance.now());
      if (!reducedMotion) rafId = requestAnimationFrame(loop);
    }

    return { start };
  })();

  /* ==========================================================================
     Public Page Renderer
     ========================================================================== */

  function renderPage() {
    applyLanguageDirection();
    const { site, profile, socials, promptsSection, prompts, worksSection, works } = state;

    document.title = loc(site.pageTitle, site.pageTitleEn) || `${profile.name} | ${site.brandName}`;

    const logoWrap = $('brand-logo-wrap');
    if (site.logo) {
      logoWrap.innerHTML = `<img src="${escapeHTML(site.logo)}" alt="${escapeHTML(site.brandName)}">`;
      logoWrap.hidden = false;
    } else logoWrap.hidden = true;

    $('brand-wordmark').textContent = site.brandName || 'YQ ARCH';
    $('brand-sub').textContent = site.domainLabel || '';

    const langBtn = $('lang-toggle-btn');
    langBtn.textContent = t('langSwitch');
    langBtn.setAttribute('aria-label', t('langSwitchAria'));
    $('copy-page-btn').title = t('copyPage');
    $('copy-page-btn').setAttribute('aria-label', t('copyPage'));
    $('lightbox-close').textContent = t('closeLightbox');

    // Profile
    const avatarWrap = $('avatar-frame');
    if (profile.avatar) {
      avatarWrap.innerHTML = `<img src="${escapeHTML(profile.avatar)}" alt="${escapeHTML(profile.name)}" id="profile-avatar-img">`;
      $('profile-avatar-img').addEventListener('error', () => { avatarWrap.innerHTML = '<div class="avatar-fallback">YQ</div>'; });
    } else avatarWrap.innerHTML = '<div class="avatar-fallback">YQ</div>';

    $('profile-name').textContent = profile.name || '';
    const roleText = loc(profile.title, profile.titleEn);
    $('profile-role-text').textContent = roleText;
    $('profile-role').hidden = !roleText;
    const bioText = loc(profile.bio, profile.bioEn);
    $('profile-bio').textContent = bioText;
    $('profile-bio').hidden = !bioText;

    // Direct Contact
    const contactEl = $('contact-strip');
    const contactItems = [];
    if (profile.email) {
      contactItems.push(`
        <div class="contact-pill">
          <a class="contact-link" href="mailto:${escapeHTML(profile.email)}">
            <span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg></span>
            <span class="contact-info"><span class="contact-kind">${escapeHTML(t('emailKind'))}</span><span class="contact-val">${escapeHTML(profile.email)}</span></span>
          </a>
          <button type="button" class="copy-mini" data-copy="${escapeHTML(profile.email)}" data-copy-msg="${escapeHTML(t('copiedEmail'))}" title="${escapeHTML(t('copiedEmail'))}" aria-label="${escapeHTML(t('copiedEmail'))}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </div>`);
    }
    if (profile.phone) {
      contactItems.push(`
        <div class="contact-pill">
          <a class="contact-link" href="tel:${escapeHTML(profile.phone.replace(/\s+/g, ''))}">
            <span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
            <span class="contact-info"><span class="contact-kind">${escapeHTML(t('phoneKind'))}</span><span class="contact-val">${escapeHTML(formatPhoneDisplay(profile.phone))}</span></span>
          </a>
          <button type="button" class="copy-mini" data-copy="${escapeHTML(profile.phone)}" data-copy-msg="${escapeHTML(t('copiedPhone'))}" title="${escapeHTML(t('copiedPhone'))}" aria-label="${escapeHTML(t('copiedPhone'))}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </div>`);
    }
    contactEl.hidden = contactItems.length === 0;
    contactEl.innerHTML = contactItems.join('');

    // 3D Glowing Floating Social Cards
    const visibleSocials = (socials || []).filter((s) => s.visible !== false);
    const socialGrid = $('social-grid');
    socialGrid.hidden = visibleSocials.length === 0;
    socialGrid.innerHTML = visibleSocials.map((s) => {
      const icon = (PLATFORM_CATALOG[s.platform] || PLATFORM_CATALOG.website).svg;
      const href = sanitizeUrl(s.url) || '#';
      const isMail = href.startsWith('mailto:') || href.startsWith('tel:');
      const targetAttr = isMail ? '' : ' target="_blank" rel="noopener noreferrer"';
      return `
        <li>
          <a class="social-card" data-platform="${escapeHTML(s.platform)}" href="${escapeHTML(href)}"${targetAttr}>
            <span class="social-card-bg" aria-hidden="true"></span>
            <span class="social-arrow" aria-hidden="true">↗</span>
            <span class="social-icon-3d" aria-hidden="true">${icon}</span>
            <span class="social-meta">
              <span class="social-label">${escapeHTML(s.label || PLATFORM_CATALOG[s.platform]?.name || '')}</span>
              ${s.handle ? `<span class="social-handle">${escapeHTML(s.handle)}</span>` : ''}
            </span>
          </a>
        </li>`;
    }).join('');

    // 2-Tab Switcher
    const visiblePrompts = (prompts || []).filter((p) => p.visible !== false);
    const visibleWorks = (works || []).filter((w) => w.visible !== false);
    $('nav-prompts-label').textContent = t('filterPrompts');
    $('nav-works-label').textContent = t('filterWorks');
    $('nav-prompts-count').textContent = padIndex(visiblePrompts.length);
    $('nav-works-count').textContent = padIndex(visibleWorks.length);

    document.querySelectorAll('.section-nav-btn').forEach((btn) => {
      const act = btn.dataset.filter === activeTabView;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-pressed', String(act));
    });

    $('prompts-section').hidden = activeTabView !== 'prompts';
    $('works-section').hidden = activeTabView !== 'works';

    // Prompts Section
    $('prompts-title').textContent = loc(promptsSection.title, promptsSection.titleEn) || 'Prompt';
    const prmSub = loc(promptsSection.subtitle, promptsSection.subtitleEn);
    $('prompts-subtitle').textContent = prmSub;
    $('prompts-subtitle').hidden = !prmSub;
    $('prompts-count').textContent = padIndex(visiblePrompts.length);

    const promptGrid = $('prompts-grid');
    const initPrompts = Math.max(1, Number(promptsSection.initialVisibleCount) || 4);
    if (visiblePrompts.length === 0) {
      promptGrid.innerHTML = `<div class="empty-state">${escapeHTML(t('emptyPrompts'))}</div>`;
      $('prompts-expand-wrap').hidden = true;
    } else {
      promptGrid.innerHTML = visiblePrompts.map((p, idx) => {
        const pid = p.id || `prm-${idx}`;
        const numText = promptsSection.autoNumber !== false ? padIndex(visiblePrompts.length - idx) : (p.number || padIndex(visiblePrompts.length - idx));
        const hideExtra = !promptsExpanded && idx >= initPrompts;
        const isOpen = openMdIds.has(pid);
        const mdFileName = p.mdFileName || `prompt-${numText}.md`;
        const pTitle = loc(p.title, p.titleEn);
        const pDesc = loc(p.description, p.descriptionEn);
        const mdBody = p.mdContent || mdCache[pid] || '';
        return `
          <article class="prompt-card${hideExtra ? ' is-hidden-extra' : ''}" data-prompt-id="${escapeHTML(pid)}">
            ${p.image ? `
              <div class="prompt-media" data-zoom-prompt="${escapeHTML(pid)}">
                <img src="${escapeHTML(p.image)}" alt="${escapeHTML(pTitle)}" loading="lazy">
                <div class="prompt-media-overlay"></div>
                <div class="prompt-media-badges">
                  <span class="media-chip">#${escapeHTML(numText)}${p.tag ? ` · ${escapeHTML(p.tag)}` : ''}</span>
                  ${p.featured ? `<span class="media-chip is-new">${escapeHTML(t('badgeNew'))}</span>` : ''}
                </div>
              </div>` : ''}
            <div class="prompt-body">
              <div class="prompt-head">
                <h3 class="prompt-title">${escapeHTML(pTitle || 'Prompt')}</h3>
                ${pDesc ? `<p class="prompt-desc">${escapeHTML(pDesc)}</p>` : ''}
              </div>
              <div class="md-file-bar">
                <div class="md-file-meta">
                  <span class="md-badge-icon">.md</span>
                  <span class="md-filename">${escapeHTML(mdFileName)}</span>
                </div>
                <div class="md-actions">
                  <button type="button" class="btn-red" data-prompt-download="${escapeHTML(pid)}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    <span>${escapeHTML(t('downloadMd'))}</span>
                  </button>
                  <button type="button" class="btn-outline" data-prompt-toggle="${escapeHTML(pid)}" aria-expanded="${isOpen}">
                    <span>${escapeHTML(isOpen ? t('hideText') : t('viewCopy'))}</span>
                  </button>
                </div>
              </div>
              <div class="md-preview-box${isOpen ? ' is-open' : ''}">
                <div class="md-preview-top">
                  <span class="md-preview-label">${escapeHTML(mdFileName)}</span>
                  <button type="button" class="mini-btn" data-prompt-copy="${escapeHTML(pid)}">${escapeHTML(t('copyPrompt'))}</button>
                </div>
                <pre class="md-code">${escapeHTML(mdBody || t('loadingMd'))}</pre>
              </div>
            </div>
          </article>`;
      }).join('');

      const rem = visiblePrompts.length - initPrompts;
      $('prompts-expand-wrap').hidden = rem <= 0;
      if (rem > 0) {
        $('prompts-expand-btn').setAttribute('aria-expanded', String(promptsExpanded));
        $('prompts-expand-label').textContent = promptsExpanded ? t('showLess') : t('morePrompts')(rem);
      }
    }

    // Multi-Photo Works Section
    $('works-title').textContent = loc(worksSection.title, worksSection.titleEn) || t('filterWorks');
    const wrkSub = loc(worksSection.subtitle, worksSection.subtitleEn);
    $('works-subtitle').textContent = wrkSub;
    $('works-subtitle').hidden = !wrkSub;
    const portLink = $('works-portfolio-link');
    if (worksSection.portfolioUrl) {
      portLink.href = sanitizeUrl(worksSection.portfolioUrl);
      portLink.textContent = `${loc(worksSection.portfolioLabel, worksSection.portfolioLabelEn) || 'Behance'} ↗`;
      portLink.hidden = false;
    } else portLink.hidden = true;

    const worksList = $('works-list');
    const initWorks = Math.max(1, Number(worksSection.initialVisibleCount) || 4);
    if (visibleWorks.length === 0) {
      worksList.innerHTML = `<div class="empty-state">${escapeHTML(t('emptyWorks'))}</div>`;
      $('works-expand-wrap').hidden = true;
    } else {
      worksList.innerHTML = visibleWorks.map((w, idx) => {
        const wid = w.id || `wrk-${idx}`;
        const numText = worksSection.autoNumber !== false ? padIndex(visibleWorks.length - idx) : (w.number || padIndex(visibleWorks.length - idx));
        const hideExtra = !worksExpanded && idx >= initWorks;
        const wTitle = loc(w.title, w.titleEn);
        const wCat = loc(w.category, w.categoryEn);
        const wMeta = loc(w.meta, w.metaEn);
        const wDesc = loc(w.description, w.descriptionEn);
        const imgs = Array.isArray(w.images) ? w.images.filter(Boolean) : (w.image ? [w.image] : []);
        const activeIdx = Math.min(Math.max(0, workSlideIndex[wid] || 0), Math.max(0, imgs.length - 1));
        workSlideIndex[wid] = activeIdx;
        const extUrl = sanitizeUrl(w.url);

        return `
          <article class="work-post${hideExtra ? ' is-hidden-extra' : ''}" data-work-id="${escapeHTML(wid)}">
            ${imgs.length > 0 ? `
              <div class="work-gallery">
                <div class="work-stage" data-zoom-work="${escapeHTML(wid)}">
                  <img src="${escapeHTML(imgs[activeIdx])}" alt="${escapeHTML(wTitle)}" loading="lazy">
                  <div class="prompt-media-overlay"></div>
                  <div class="work-stage-badges">
                    <span class="media-chip">#${escapeHTML(numText)}</span>
                    ${imgs.length > 1 ? `<span class="media-chip">${activeIdx + 1} / ${imgs.length}</span>` : ''}
                  </div>
                </div>
                ${imgs.length > 1 ? `
                  <button type="button" class="gallery-arrow is-prev" data-work-step="${escapeHTML(wid)}" data-dir="-1" aria-label="Previous photo">‹</button>
                  <button type="button" class="gallery-arrow is-next" data-work-step="${escapeHTML(wid)}" data-dir="1" aria-label="Next photo">›</button>
                  <div class="work-thumbs">
                    ${imgs.map((src, i) => `
                      <button type="button" class="work-thumb-btn${i === activeIdx ? ' is-active' : ''}" data-work-thumb="${escapeHTML(wid)}" data-thumb-idx="${i}" aria-label="Photo ${i + 1}">
                        <img src="${escapeHTML(src)}" alt="" loading="lazy">
                      </button>`).join('')}
                  </div>` : ''}
              </div>` : ''}
            <div class="work-body">
              <div class="work-content">
                <h3 class="work-title">${escapeHTML(wTitle || 'Project')}</h3>
                ${(wCat || wMeta || imgs.length > 1) ? `
                  <div class="work-meta-row">
                    ${wCat ? `<span class="work-cat">${escapeHTML(wCat)}</span>` : ''}
                    ${wMeta ? `<span class="work-meta">${escapeHTML(wMeta)}</span>` : ''}
                    ${imgs.length > 1 ? `<span class="work-meta">· ${escapeHTML(t('photosCount')(imgs.length))}</span>` : ''}
                  </div>` : ''}
                ${wDesc ? `<p class="work-desc">${escapeHTML(wDesc)}</p>` : ''}
              </div>
              ${extUrl ? `<a class="work-ext-btn" href="${escapeHTML(extUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t('openProjectLink'))}</a>` : ''}
            </div>
          </article>`;
      }).join('');

      const remW = visibleWorks.length - initWorks;
      $('works-expand-wrap').hidden = remW <= 0;
      if (remW > 0) {
        $('works-expand-btn').setAttribute('aria-expanded', String(worksExpanded));
        $('works-expand-label').textContent = worksExpanded ? t('showLess') : t('moreWorks')(remW);
      }
    }

    $('footer-note').textContent = loc(site.footerNote, site.footerNoteEn) || 'YQ ARCH — Yousef Qarqaz Architecture';
  }

  /* ==========================================================================
     Gallery Lightbox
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
    $('lightbox-prev').hidden = !multi;
    $('lightbox-next').hidden = !multi;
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
     Events & Init
     ========================================================================== */

  function bindEvents() {
    $('lang-toggle-btn').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; renderPage(); });
    $('contact-strip').addEventListener('click', (e) => { const btn = e.target.closest('[data-copy]'); if (btn) copyText(btn.dataset.copy, btn.dataset.copyMsg); });
    $('copy-page-btn').addEventListener('click', () => copyText(window.location.href.split('?')[0], t('copiedPage')));

    document.querySelectorAll('.section-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => { activeTabView = btn.dataset.filter; renderPage(); });
    });

    $('prompts-grid').addEventListener('click', async (e) => {
      const findPrompt = (id) => state.prompts.find((p, i) => (p.id || `prm-${i}`) === id);

      const dlBtn = e.target.closest('[data-prompt-download]');
      if (dlBtn) {
        const prm = findPrompt(dlBtn.dataset.promptDownload);
        if (!prm) return;
        const fname = (prm.mdFileName || 'prompt.md').endsWith('.md') ? (prm.mdFileName || 'prompt.md') : `${prm.mdFileName}.md`;
        const content = await resolvePromptMarkdown(prm);
        if (content) {
          downloadFile(fname, content, 'text/markdown;charset=utf-8');
          showToast(t('downloadedFile')(fname));
        } else showToast(t('noMdContent'));
        return;
      }

      const toggleBtn = e.target.closest('[data-prompt-toggle]');
      if (toggleBtn) {
        const id = toggleBtn.dataset.promptToggle;
        if (openMdIds.has(id)) { openMdIds.delete(id); renderPage(); return; }
        openMdIds.add(id);
        renderPage();
        const prm = findPrompt(id);
        if (prm) { await resolvePromptMarkdown(prm); renderPage(); }
        return;
      }

      const copyBtn = e.target.closest('[data-prompt-copy]');
      if (copyBtn) {
        const prm = findPrompt(copyBtn.dataset.promptCopy);
        if (!prm) return;
        const content = await resolvePromptMarkdown(prm);
        if (content) copyText(content, t('copiedPrompt'));
        return;
      }

      const zoom = e.target.closest('[data-zoom-prompt]');
      if (zoom) {
        const prm = findPrompt(zoom.dataset.zoomPrompt);
        if (prm?.image) openLightbox([prm.image], 0, loc(prm.title, prm.titleEn));
      }
    });

    $('works-list').addEventListener('click', (e) => {
      const findWork = (id) => state.works.find((w, i) => (w.id || `wrk-${i}`) === id);

      const stepBtn = e.target.closest('[data-work-step]');
      if (stepBtn) {
        const id = stepBtn.dataset.workStep, dir = Number(stepBtn.dataset.dir) || 1;
        const w = findWork(id);
        if (!w || !w.images?.length) return;
        workSlideIndex[id] = ((workSlideIndex[id] || 0) + dir + w.images.length) % w.images.length;
        renderPage();
        return;
      }

      const thumbBtn = e.target.closest('[data-work-thumb]');
      if (thumbBtn) {
        workSlideIndex[thumbBtn.dataset.workThumb] = Number(thumbBtn.dataset.thumbIdx) || 0;
        renderPage();
        return;
      }

      const stage = e.target.closest('[data-zoom-work]');
      if (stage) {
        const id = stage.dataset.zoomWork, w = findWork(id);
        if (w?.images?.length) openLightbox(w.images, workSlideIndex[id] || 0, loc(w.title, w.titleEn));
      }
    });

    $('prompts-expand-btn').addEventListener('click', () => { promptsExpanded = !promptsExpanded; renderPage(); });
    $('works-expand-btn').addEventListener('click', () => { worksExpanded = !worksExpanded; renderPage(); });

    $('lightbox-close').addEventListener('click', closeLightbox);
    $('lightbox-prev').addEventListener('click', () => stepLightbox(-1));
    $('lightbox-next').addEventListener('click', () => stepLightbox(1));
    $('lightbox').addEventListener('click', (e) => { if (e.target === $('lightbox')) closeLightbox(); });

    document.addEventListener('keydown', (e) => {
      if (!$('lightbox').classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  async function init() {
    const res = await fetch('./config.json', { cache: 'no-store' });
    state = await res.json();

    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get('lang') || '').toLowerCase();
    let savedLang = '';
    try { savedLang = localStorage.getItem(LANG_KEY) || ''; } catch {}
    if (urlLang === 'en' || urlLang === 'ar') lang = urlLang;
    else if (savedLang === 'en' || savedLang === 'ar') lang = savedLang;
    else lang = state.site?.defaultLang || 'ar';

    const tabParam = (params.get('tab') || '').toLowerCase();
    if (tabParam === 'works' || tabParam === 'work') activeTabView = 'works';
    else if (tabParam === 'prompt' || tabParam === 'prompts') activeTabView = 'prompts';
    else activeTabView = state.site?.defaultTab === 'works' ? 'works' : 'prompts';

    cadEngine.start(state.site?.cadPattern !== false);
    renderPage();
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
