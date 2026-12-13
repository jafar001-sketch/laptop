/* داده‌های پورت‌ها، شبیه‌ساز لبه لپ‌تاپ و کد رنگ USB */

window.sidePortDetails = {
    dc: { title: '۱. پورت شارژ سوزنی / اختصاصی (DC-In)', desc: 'فقط برای آداپتور برق خود لپ‌تاپ است (به‌ویژه در لپ‌تاپ‌های گیمینگ پرقدرت ۱۸۰ تا ۳۳۰ وات). هرگز شارژر برند دیگر را به زور داخل آن نکنید.' },
    magsafe: { title: '۲. پورت شارژ مغناطیسی (MagSafe / اختصاصی)', desc: 'در مک‌بوک‌های جدید اپل وجود دارد؛ کابل با آهنربا می‌چسبد و اگر پایتان به سیم گیر کند، به‌راحتی جدا می‌شود و لپ‌تاپ روی زمین نمی‌افتد.' },
    lan: { title: '۳. پورت شبکه سیمی (RJ-45 Ethernet / LAN)', desc: 'برای اتصال مستقیم کابل اینترنت مودم با حداکثر پایداری و کمترین تأخیر (پینگ) در بازی آنلاین و جلسات.' },
    hdmi: { title: '۴. پورت تصویر و صدا (HDMI 1.4 / 2.0 / 2.1)', desc: 'استانداردترین پورت برای اتصال لپ‌تاپ به تلویزیون و مانیتور؛ هم تصویر و هم صدا را با یک کابل منتقل می‌کند.' },
    dp: { title: '۵. پورت دیسپلی‌پورت (DisplayPort / Mini-DP)', desc: 'محبوب مانیتورهای گیمینگ با نرخ نوسازی بالا (144Hz/240Hz) و اتصال چند مانیتور حرفه‌ای.' },
    tb: { title: '۶. پورت تاندربولت (Thunderbolt 3 / 4 / 5 ⚡)', desc: 'قوی‌ترین پورت دنیا با شکل بیضی Type-C و علامت رعدوبرق؛ سرعت ۴۰ تا ۱۲۰ گیگابیت، خروجی تصویر 4K/8K و شارژ هم‌زمان.' },
    usbc: { title: '۷. پورت USB Type-C (دوطرفه و قرینه)', desc: 'کوچک و دوطرفه؛ بسته به علامت کنارش می‌تواند فایل منتقل کند، تصویر بدهد (DP) یا لپ‌تاپ را شارژ کند (PD).' },
    usba: { title: '۸. پورت مستطیلی USB Type-A (رنگ آبی = USB 3.x)', desc: 'پورت کلاسیک فلش، موس و هارد اکسترنال. رنگ مشکی آن قدیمی (USB 2.0) و رنگ آبی یا فیروزه‌ای آن پرسرعت (USB 3.x) است.' },
    sd: { title: '۹. کارت‌خوان حافظه (SD / microSD Card Reader)', desc: 'برای خواندن مستقیم رم دوربین عکاسی (SD) یا کارت حافظه گوشی و پهپاد (microSD).' },
    audio: { title: '۱۰. جک ۳.۵ میلی‌متری صدا + شیار قفل کنزینگتون + خشاب سیم‌کارت', desc: 'سوراخ گرد برای هدفون و میکروفون ترکیبی؛ سوراخ مستطیلی ریز برای قفل سیمی ضدسرقت روی میز؛ خشاب سوزنی برای سیم‌کارت 4G/5G در مدل‌های سازمانی.' }
};

window.twelvePorts = [
    {
        nameFa: 'پورت USB Type-A (مستطیلی کلاسیک)', nameEn: 'USB 2.0 (مشکی) / USB 3.x (آبی)', cat: 'data',
        desc: 'پورت مستطیلی یک‌طرفه برای فلش مموری، موس، کیبورد و هارد اکسترنال. داخل مشکی = USB 2.0 کُند؛ داخل آبی = USB 3.0 به بالا (۱۰ برابر سریع‌تر).',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><rect x="20" y="10" width="160" height="50" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/><rect x="30" y="18" width="140" height="12" fill="#2563eb"/><rect x="45" y="34" width="110" height="4" fill="#fbbf24"/></svg>'
    },
    {
        nameFa: 'پورت USB Type-C (بیضی دوطرفه)', nameEn: 'USB-C (3.2 / USB4)', cat: 'data',
        desc: 'پورت کوچک، قرینه و دوطرفه مدرن. امکانات آن (تصویر یا شارژ) به علامت‌های کنارش بستگی دارد.',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><rect x="50" y="20" width="100" height="30" rx="15" fill="#0f172a" stroke="#64748b" stroke-width="2.5"/><rect x="64" y="33" width="72" height="4" rx="2" fill="#94a3b8"/></svg>'
    },
    {
        nameFa: 'پورت تاندربولت (Thunderbolt)', nameEn: 'Thunderbolt 3 / 4 / 5 (⚡)', cat: 'power',
        desc: 'شکل ظاهری USB-C با نماد رعدوبرق ⚡؛ سرعت ۴۰ تا ۱۲۰ گیگابیت، خروجی دو مانیتور 4K و شارژ لپ‌تاپ.',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><path d="M36 22 L27 36 L34 36 L30 48 L43 33 L36 33 Z" fill="#0284c7"/><rect x="55" y="20" width="100" height="30" rx="15" fill="#0f172a" stroke="#0284c7" stroke-width="2.5"/><rect x="69" y="33" width="72" height="4" rx="2" fill="#38bdf8"/></svg>'
    },
    {
        nameFa: 'پورت HDMI (تصویر و صدا)', nameEn: 'HDMI 1.4 / 2.0 / 2.1', cat: 'display',
        desc: 'ذوزنقه‌ای پخ‌خورده برای اتصال مستقیم به تلویزیون، مانیتور و پروژکتور با انتقال هم‌زمان صدا و تصویر.',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><polygon points="40,16 160,16 160,40 146,54 54,54 40,40" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><rect x="56" y="32" width="88" height="5" fill="#fbbf24"/></svg>'
    },
    {
        nameFa: 'پورت DisplayPort / Mini-DP', nameEn: 'DisplayPort', cat: 'display',
        desc: 'یک گوشه صاف و یک گوشه پخ؛ مخصوص مانیتورهای گیمینگ با هرتز بالا (144Hz/240Hz) و اتصال چند مانیتور.',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><polygon points="45,16 155,16 155,40 140,54 45,54" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><rect x="58" y="32" width="82" height="5" fill="#94a3b8"/></svg>'
    },
    {
        nameFa: 'جک ترکیبی هدفون و میکروفون', nameEn: '3.5mm Audio Combo Jack', cat: 'other',
        desc: 'سوراخ گرد استاندارد برای هندزفری، هدفون سیمی و اسپیکر بدون تأخیر صدا.',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><circle cx="100" cy="35" r="20" fill="#475569" stroke="#94a3b8" stroke-width="2.5"/><circle cx="100" cy="35" r="11" fill="#0f172a"/></svg>'
    },
    {
        nameFa: 'پورت کابل شبکه (LAN)', nameEn: 'RJ-45 Ethernet Port', cat: 'other',
        desc: 'اتصال مستقیم کابل اینترنت از مودم برای سرعت ثابت و پینگ پایین در بازی و جلسات.',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><path d="M62 14 H138 V46 H124 V56 H76 V46 H62 Z" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/></svg>'
    },
    {
        nameFa: 'کارت‌خوان SD و microSD', nameEn: 'SD / microSD Card Reader', cat: 'data',
        desc: 'شیار باریک برای قرار دادن مستقیم کارت حافظه دوربین عکاسی (SD) یا موبایل (microSD).',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><rect x="35" y="28" width="80" height="14" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="2"/><rect x="128" y="30" width="38" height="10" rx="2" fill="#0f172a" stroke="#64748b" stroke-width="2"/></svg>'
    },
    {
        nameFa: 'پورت شارژ سوزنی / مستطیلی', nameEn: 'Barrel DC-In Power Jack', cat: 'power',
        desc: 'درگاه اختصاصی آداپتور برق در لپ‌تاپ‌های گیمینگ و میان‌رده (گرد سوزنی یا مستطیلی لنوو).',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><circle cx="100" cy="35" r="19" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><circle cx="100" cy="35" r="4.5" fill="#fbbf24"/></svg>'
    },
    {
        nameFa: 'پورت شارژ مغناطیسی MagSafe', nameEn: 'MagSafe 3 / Magnetic Power', cat: 'power',
        desc: 'پورت شارژ آهنربایی در مک‌بوک‌ها که در صورت کشیده شدن سیم به‌راحتی جدا می‌شود.',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><rect x="52" y="22" width="96" height="26" rx="8" fill="#1e293b" stroke="#3b82f6" stroke-width="2.5"/><circle cx="76" cy="35" r="3" fill="#fbbf24"/><circle cx="92" cy="35" r="3" fill="#fbbf24"/><circle cx="108" cy="35" r="3" fill="#fbbf24"/><circle cx="124" cy="35" r="3" fill="#fbbf24"/></svg>'
    },
    {
        nameFa: 'شیار قفل ضدسرقت کنزینگتون', nameEn: 'Kensington Security Slot', cat: 'other',
        desc: 'سوراخ مستطیلی کوچک متصل به شاسی فلزی برای بستن قفل سیمی لپ‌تاپ به میز در محیط‌های عمومی.',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><rect x="82" y="27" width="36" height="16" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="2.5"/></svg>'
    },
    {
        nameFa: 'خشاب سیم‌کارت (SIM / WWAN)', nameEn: 'Nano-SIM Card Tray', cat: 'other',
        desc: 'در لپ‌تاپ‌های تجاری (ThinkPad/EliteBook/Latitude) برای اتصال مستقیم به اینترنت همراه 4G/5G.',
        svg: '<svg viewBox="0 0 200 70" style="width:100%;height:68px;"><rect x="65" y="28" width="70" height="14" rx="4" fill="#334155" stroke="#64748b" stroke-width="2"/><circle cx="125" cy="35" r="2.5" fill="#0f172a"/></svg>'
    }
];

window.usbColorGuide = [
    { color: '#1e293b', name: 'مشکی (Black)', spec: 'USB 2.0 (۴۸۰ مگابیت)', desc: 'کُندترین نسخه؛ عالی برای موس، کیبورد و دانگل بلوتوث.' },
    { color: '#2563eb', name: 'آبی (Blue)', spec: 'USB 3.0 / 3.1 Gen1 (۵ گیگابیت)', desc: 'حدود ۱۰ برابر سریع‌تر از مشکی؛ مناسب فلش و هارد اکسترنال.' },
    { color: '#0891b2', name: 'فیروزه‌ای (Teal/Cyan)', spec: 'USB 3.1 / 3.2 Gen2 (۱۰ گیگابیت)', desc: 'دو برابر سریع‌تر از آبی؛ مناسب SSD اکسترنال پرسرعت.' },
    { color: '#eab308', name: 'زرد / نارنجی / قرمز', spec: 'Always-On / Sleep & Charge', desc: 'حتی وقتی لپ‌تاپ خاموش است هم برق می‌دهد و گوشی را شارژ می‌کند (قرمز معمولاً ۱۰Gbps هم هست).' }
];
