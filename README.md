# YQ ARCH — Yousef Qarqaz Architecture

الموقع المباشر: **https://yqarch.github.io/**

الموقع نظيف 100% للزوار (بدون أي محرر أو اختصارات داخل الصفحة)، والتعديل عليه يتم **حصراً عند تسجيل دخولك إلى حسابك على GitHub (`yqarch`)**.

---

## كيف تعدّل أو تضيف محتوى جديداً من حسابك على GitHub؟

### 1) إضافة برومبت جديد (`Prompt` — صورة + ملف `.md`)
1. ارفع **الصورة** إلى مجلد [`assets/`](https://github.com/yqarch/yqarch.github.io/upload/main/assets) (مثلاً `villa-03.jpg`).
2. ارفع **ملف `.md`** إلى مجلد [`prompts/`](https://github.com/yqarch/yqarch.github.io/upload/main/prompts) (مثلاً `villa-03.md`).
3. افتح [`config.json`](https://github.com/yqarch/yqarch.github.io/edit/main/config.json) وأضف عنصراً جديداً في بداية قائمة `"prompts"`:
```json
{
  "id": "prm-3",
  "title": "عنوان البرومبت بالعربي",
  "titleEn": "Prompt Title in English",
  "description": "وصف مختصر",
  "descriptionEn": "Short description",
  "tag": "Exterior · AI Arch",
  "image": "./assets/villa-03.jpg",
  "mdFileName": "villa-03.md",
  "mdUrl": "./prompts/villa-03.md",
  "featured": true,
  "visible": true
}
```
4. اضغط **Commit changes** — وخلال ~15 ثانية يظهر البرومبت مع زر **تحميل `.md`** وزر **عرض / نسخ** تلقائياً!

### 2) إضافة منشور عمل جديد (`أعمالي` — عدة صور تحتها عنوان)
1. ارفع صور المشروع إلى [`assets/`](https://github.com/yqarch/yqarch.github.io/upload/main/assets).
2. افتح [`config.json`](https://github.com/yqarch/yqarch.github.io/edit/main/config.json) وأضف عنصراً جديداً في بداية قائمة `"works"`:
```json
{
  "id": "wrk-3",
  "title": "اسم المشروع تحت الصور",
  "titleEn": "Project Title",
  "category": "عمارة سكنية",
  "categoryEn": "Residential",
  "meta": "عمّان · 2026",
  "metaEn": "Amman · 2026",
  "description": "وصف مختصر للمشروع",
  "descriptionEn": "Short project overview",
  "images": [
    "./assets/project-1.jpg",
    "./assets/project-2.jpg",
    "./assets/project-3.jpg"
  ],
  "url": "https://www.behance.net/yusefqz",
  "visible": true
}
```
3. اضغط **Commit changes** ويتحدّث موقعك تلقائياً.
