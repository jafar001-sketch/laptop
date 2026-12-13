# مرجع جامع سخت‌افزار کامپیوتر و لپ‌تاپ

یک راهنمای فارسی، تعاملی، چندبخشی و سازگار با **GitHub Pages** (و حالت آفلاین روی کامپیوتر) برای شناخت پردازنده‌ها، نسل‌های رم، ۲۲ برند جهانی و ژاپنی، پورت‌ها، کارت‌های گرافیک و چک‌لیست خرید لپ‌تاپ.

## بخش‌های سایت

- [`index.html`](index.html): صفحه اصلی و فهرست ورود سریع به ۷ بخش تخصصی
- [`fundamentals.html`](fundamentals.html): بخش ۰ — مبانی اولیه و ساده برای تازه‌کارها: واحدهای داده (**Bit / Byte / KB / MB / GB / TB**) با مبدل سریع، جدول رزولوشن‌ها (**HD / WXGA / Full HD / WUXGA / 2K / 4K**)، فرق RAM و SSD، هسته/GHz، سیستم‌عامل، وای‌فای و باتری
- [`basics.html`](basics.html): بخش ۱ — اصول سخت‌افزار، رمزگشای پیشرفته CPU و تمام پسوندهای Intel و AMD (شامل **G1 / G4 / G7**، **Y**، **M/MQ/HQ/HK**، **V**، **N-Series**، **X3D**، **Athlon / Ryzen AI / Threadripper** و راز رقم سوم Ryzen)
- [`generations.html`](generations.html): جدول جامع ۳۶ نسل پردازنده Intel، AMD (شامل FX/A-Series)، Apple Silicon (M1–M4) و Snapdragon X با تاریخ عرضه و سازگاری رم DDR3/DDR4/DDR5/LPDDR
- [`brands.html`](brands.html): دایرةالمعارف ۲۲ برند لپ‌تاپ (۱۴ برند جهانی + ۸ برند اصیل ژاپنی)
- [`ports.html`](ports.html): شبیه‌ساز تعاملی لبه لپ‌تاپ، رسم SVG دوازده پورت و راهنمای کد رنگ USB
- [`gpu.html`](gpu.html): مرجع کارت گرافیک (GPU)، رمزگشای هوشمند، مقایسه آنبرد/مجزا و جدول رده‌بندی ۱۸ گرافیک
- [`advisor.html`](advisor.html): دستیار هوشمند انتخاب سیستم و چک‌لیست تعاملی ۸ مرحله‌ای تست لپ‌تاپ نو و استوک

## ساختار پروژه

```text
├── index.html
├── basics.html
├── generations.html
├── brands.html
├── ports.html
├── gpu.html
├── advisor.html
├── .nojekyll
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        ├── app.js
        ├── data/
        │   ├── cpu-data.js
        │   ├── brands-data.js
        │   ├── ports-data.js
        │   └── gpu-data.js
        └── pages/
            ├── basics.js
            ├── generations.js
            ├── brands.js
            ├── ports.js
            ├── gpu.js
            └── advisor.js
```

## اجرای روی GitHub Pages

1. در مخزن GitHub وارد **Settings → Pages** شوید.
2. در قسمت **Source** گزینه **Deploy from a branch** را انتخاب کنید.
3. شاخه `main` و پوشه `/ (root)` را انتخاب و روی **Save** کلیک کنید.
4. پس از چند لحظه سایت روی آدرس زیر در دسترس خواهد بود:

   `https://jafar001-sketch.github.io/laptop/`
