# آموزش ساده‌ی مبانی کامپیوتر و لپ‌تاپ

یک راهنمای فارسی، ساده و قدم‌به‌قدم در **۷ درس کوتاه** برای یادگیری عمومی مبانی کامپیوتر و لپ‌تاپ — بدون اصطلاحات پیچیده و سازگار با **GitHub Pages** (و حالت آفلاین روی کامپیوتر).

## ۷ درس راهنما

- [`index.html`](index.html): شروع یادگیری و نقشه راه ۷ درس
- [`fundamentals.html`](fundamentals.html): **درس ۱** — واحدهای داده (**Bit / Byte / KB / MB / GB / TB**) با مبدل سریع، جدول رزولوشن‌ها (**HD / WXGA / Full HD / WUXGA / 2K / 4K**)، فرق RAM و SSD، هسته/GHz، سیستم‌عامل، وای‌فای و باتری
- [`basics.html`](basics.html): **درس ۲** — شناخت پردازنده (CPU)، معنی حروف آخر Intel و AMD (شامل **G1 / G4 / G7**، **Y**، **M/MQ/HQ/HK**، **V**، **N-Series**، **X3D**، **Athlon / Ryzen AI / Threadripper** و راز رقم سوم Ryzen) و رمزگشای ساده
- [`generations.html`](generations.html): **درس ۳** — جدول ۳۶ نسل پردازنده Intel، AMD، Apple Silicon (M1–M4) و Snapdragon X با زبان ساده و سازگاری رم DDR3/DDR4/DDR5/LPDDR
- [`brands.html`](brands.html): **درس ۴** — شناخت ۲۲ برند لپ‌تاپ (۱۴ برند جهانی + ۸ برند اصیل ژاپنی) و کاربرد هر سری
- [`ports.html`](ports.html): **درس ۵** — شبیه‌ساز تعاملی لبه لپ‌تاپ، رسم SVG دوازده پورت و راهنمای کد رنگ USB
- [`gpu.html`](gpu.html): **درس ۶** — کارت گرافیک (GPU) به زبان ساده، تفاوت آنبرد و مجزا، رمزگشای هوشمند و جدول ۲۱ گرافیک NVIDIA، AMD، Intel و Apple
- [`advisor.html`](advisor.html): **درس ۷** — تمرین عملی تطبیق سخت‌افزار با نوع کار و چک‌لیست تعاملی ۸ مرحله‌ای بررسی سلامت و مشخصات لپ‌تاپ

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
