/* داده‌های کارت گرافیک (GPU) و رمزگشا */

window.gpuPresetsData = {
    'NVIDIA GTX 1650': { brand: 'NVIDIA', type: 'گرافیک مجزا (اقتصادی پرکاربرد)', vram: '4GB GDDR5/GDDR6', tgp: '35W تا 75W (لپ‌تاپ و کیس)', usage: 'بسیار رایج در لپ‌تاپ‌ها و کیس‌های اقتصادی ایران؛ مصرف کم، خنک و مناسب بازی‌های سبک/متوسط (GTA V, CS2, FIFA) و فتوشاپ، اما VRAM 4GB در بازی‌های سنگین جدید محدودیت دارد.' },
    'AMD Radeon RX 580': { brand: 'AMD', type: 'گرافیک مجزا دسکتاپ (محبوب استوک ایران)', vram: '8GB GDDR5 (یا 4GB)', tgp: 'حدود 185W (نیازمند پاور واقعی ۴۵۰-۵۰۰W)', usage: 'از پرفروش‌ترین کارت‌های استوک کیس در ایران؛ قدرت خوب برای بازی‌های 1080p و تدوین اقتصادی، اما چون بسیاری از نمونه‌های استوک سابقه ماینینگ دارند، تست دما و پایداری و داشتن پاور استاندارد بسیار مهم است.' },
    'NVIDIA Quadro P1000 / P2000': { brand: 'NVIDIA', type: 'گرافیک مجزا ورک‌استیشن (استوک مهندسی)', vram: '4GB GDDR5', tgp: '40W تا 75W', usage: 'گرافیک اصلی لپ‌تاپ‌های مهندسی استوک (HP ZBook, Dell Precision, ThinkPad P)؛ بسیار پایدار برای AutoCAD، SolidWorks، Revit و تدوین نیمه‌حرفه‌ای.' },
    'NVIDIA RTX 4060': { brand: 'NVIDIA', type: 'گرافیک مجزا (Dedicated)', vram: '8GB GDDR6', tgp: '35W تا 140W', usage: 'استاندارد طلایی گیمینگ روز (1080p/1440p)، تدوین 4K، طراحی سه‌بعدی و هوش مصنوعی. نسخه بالای 100W در لپ‌تاپ‌های گیمینگ بهترین عملکرد را دارد.' },
    'NVIDIA RTX 3050': { brand: 'NVIDIA', type: 'گرافیک مجزا (Dedicated)', vram: '4GB یا 6GB GDDR6', tgp: '35W تا 95W', usage: 'اقتصادی برای شروع بازی‌های جدید، تدوین ویدیو Full HD، فتوشاپ و اتوکد. نسخه 6GB VRAM ارزش خرید بیشتری دارد.' },
    'NVIDIA RTX 4050': { brand: 'NVIDIA', type: 'گرافیک مجزا (Dedicated)', vram: '6GB GDDR6', tgp: '45W تا 140W', usage: 'بهترین گزینه اقتصادی نسل ۴۰ برای بازی‌های جدید با DLSS 3 و تدوین نیمه‌حرفه‌ای.' },
    'NVIDIA RTX 5070': { brand: 'NVIDIA', type: 'گرافیک مجزا (نسل جدید Blackwell)', vram: '8GB یا 12GB GDDR7', tgp: '50W تا 140W', usage: 'گیمینگ حرفه‌ای نسل جدید، انیمیشن‌سازی، رندر معماری سنگین و هوش مصنوعی سریع با حافظه GDDR7.' },
    'Intel Iris Xe': { brand: 'Intel', type: 'گرافیک آنبرد / مجتمع (Integrated)', vram: 'مشترک از RAM سیستم', tgp: 'کم‌مصرف (داخل CPU)', usage: 'وب‌گردی، فیلم 4K، آفیس، برنامه‌نویسی و فتوشاپ سبک. با رم دوکاناله (Dual Channel) بهترین سرعت را می‌دهد.' },
    'Intel Arc 140V': { brand: 'Intel', type: 'گرافیک آنبرد مدرن (Lunar Lake)', vram: 'مشترک پرسرعت از LPDDR5X', tgp: 'کم‌مصرف (داخل Ultra 200V)', usage: 'جهش بزرگ اینتل در گرافیک مجتمع؛ مناسب تدوین سبک، هوش مصنوعی و بازی‌های متوسط با باتری عالی.' },
    'AMD Radeon 780M': { brand: 'AMD', type: 'گرافیک آنبرد پیشرفته (Integrated)', vram: 'مشترک از RAM پرسرعت', tgp: 'کم‌مصرف (داخل Ryzen)', usage: 'از قوی‌ترین گرافیک‌های آنبرد دنیا؛ در لپ‌تاپ‌های باریک بدون نیاز به گرافیک مجزا بازی‌های روز را با تنظیمات متوسط اجرا می‌کند.' },
    'AMD Radeon 890M': { brand: 'AMD', type: 'گرافیک آنبرد پرچمدار (RDNA 3.5)', vram: 'مشترک از LPDDR5X', tgp: 'کم‌مصرف (داخل Ryzen AI 300)', usage: 'نسل جدیدتر از 780M؛ بهترین گرافیک مجتمع لپ‌تاپ‌های ویندوزی برای بازی و تولید محتوا در بدنه باریک.' },
    'AMD Radeon Vega 8': { brand: 'AMD', type: 'گرافیک آنبرد رایج (نسل قبل)', vram: 'مشترک از RAM سیستم', tgp: 'کم‌مصرف (داخل Ryzen 3000-5000)', usage: 'بسیار رایج در لپ‌تاپ‌های اقتصادی Ryzen؛ عالی برای آفیس، فیلم، فتوشاپ سبک و بازی‌های سبک‌تر.' },
    'AMD Radeon RX 7600S': { brand: 'AMD', type: 'گرافیک مجزا (میان‌رده RDNA 3)', vram: '8GB GDDR6', tgp: '50W تا 95W', usage: 'رقیب اقتصادی RTX 4060 در لپ‌تاپ‌های گیمینگ باریک AMD با ۸ گیگابایت VRAM.' },
    'AMD Radeon RX 7700S': { brand: 'AMD', type: 'گرافیک مجزا (بالارده اقتصادی RDNA 3)', vram: '8GB GDDR6', tgp: '75W تا 100W', usage: 'عملکرد عالی در بازی‌های 1080p و 1440p و تدوین ویدیو با قیمت منطقی.' },
    'Apple M3 Pro': { brand: 'Apple', type: 'یکپارچه روی تراشه (Unified)', vram: '18GB یا 36GB یکپارچه', tgp: 'فوق‌کم‌مصرف و بی‌صدا', usage: 'مخصوص مک‌بوک پرو برای تدوین سنگین 4K/8K، طراحی گرافیک و کدنویسی حرفه‌ای با شارژدهی طولانی.' }
};

window.eighteenGPUs = [
    { model: 'Intel HD Graphics (4000 / 520 / 620)', brand: 'Intel', type: 'آنبرد (استوک نسل ۳ تا ۸)', vram: 'مشترک (RAM)', tgp: '15W (مشترک)', tier: 'بسیار رایج در لپ‌تاپ‌های استوک اداری؛ کافی برای آفیس، فیلم، کلاس آنلاین و وب‌گردی' },
    { model: 'Intel UHD Graphics (از جمله سری G1)', brand: 'Intel', type: 'آنبرد (مجتمع)', vram: 'مشترک (RAM)', tgp: '15W - 28W (مشترک)', tier: 'روزمره، فیلم و کارهای اداری پایه' },
    { model: 'AMD Radeon Vega 6 / Vega 8', brand: 'AMD', type: 'آنبرد (نسل قبل)', vram: 'مشترک (RAM)', tgp: '15W - 28W (مشترک)', tier: 'اداری، دانشجویی و بازی‌های خیلی سبک (Ryzen 3000-5000)' },
    { model: 'Intel Iris Xe Graphics (G7 نسل ۱۱ تا ۱۳)', brand: 'Intel', type: 'آنبرد (مجتمع)', vram: 'مشترک (RAM)', tgp: '15W - 28W (مشترک)', tier: 'دانشجویی، برنامه‌نویسی و فتوشاپ سبک' },
    { model: 'AMD Radeon 610M / 660M / 680M / 760M', brand: 'AMD', type: 'آنبرد (مجتمع)', vram: 'مشترک (RAM)', tgp: '15W - 35W (مشترک)', tier: 'اداری، فتوشاپ و بازی‌های آنلاین سبک' },
    { model: 'Apple M1 / M2 / M3 / M4 (پایه)', brand: 'Apple', type: 'یکپارچه (Unified)', vram: '8GB - 24GB یکپارچه', tgp: 'فوق‌کم‌مصرف', tier: 'طراحی گرافیک و تدوین سبک در مک‌بوک ایر' },
    { model: 'Intel Arc Graphics / Arc 140V', brand: 'Intel', type: 'آنبرد جدید', vram: 'مشترک (RAM)', tgp: '17W - 45W (مشترک)', tier: 'تدوین ویدیو سبک و بازی‌های متوسط در لپ‌تاپ باریک' },
    { model: 'AMD Radeon 780M / 880M / 890M', brand: 'AMD', type: 'آنبرد پیشرفته', vram: 'مشترک پرسرعت', tgp: '28W - 54W (مشترک)', tier: 'قوی‌ترین آنبردها؛ اجرای بازی‌های روز با تنظیمات متوسط' },
    { model: 'NVIDIA GT 730 / GT 1030 (دسکتاپ پایه)', brand: 'NVIDIA', type: 'مجزا (اقتصادی قدیمی)', vram: '2GB - 4GB DDR3/GDDR5', tgp: '30W - 49W', tier: 'فقط خروجی تصویر کیس‌های اداری، فیلم و کارهای خیلی سبک (برای بازی سنگین نیست)' },
    { model: 'NVIDIA GeForce MX150 / MX250 / MX350 / MX450', brand: 'NVIDIA', type: 'مجزا (کم‌مصرف لپ‌تاپ)', vram: '2GB - 4GB GDDR5/6', tgp: '25W - 30W', tier: 'بسیار رایج در لپ‌تاپ‌های باریک اداری/دانشجویی استوک برای فتوشاپ و بازی‌های سبک' },
    { model: 'NVIDIA Quadro M1000M / M2000M / P1000 / P2000', brand: 'NVIDIA', type: 'مجزا (ورک‌استیشن استوک)', vram: '2GB - 4GB GDDR5', tgp: '40W - 75W', tier: 'بسیار پرکاربرد در ZBook و Precision استوک برای اتوکد، سالیدورکس و تدوین سبک' },
    { model: 'NVIDIA GeForce GTX 1050 / 1050 Ti / 1650', brand: 'NVIDIA', type: 'مجزا (اقتصادی محبوب)', vram: '4GB GDDR5/6', tgp: '35W - 75W', tier: 'کم‌مصرف و پرفروش در استوک و کیس‌های اقتصادی برای GTA V، CS2، فیفا و ادیت Full HD' },
    { model: 'AMD Radeon RX 570 / RX 580 (دسکتاپ استوک)', brand: 'AMD', type: 'مجزا (کیس استوک پرطرفدار)', vram: '4GB - 8GB GDDR5', tgp: '150W - 185W', tier: 'بسیار رایج در کیس‌های اقتصادی دیوار؛ قدرت مناسب 1080p (نیازمند پاور استاندارد و تست سلامت)' },
    { model: 'NVIDIA GeForce RTX 2050 / 3050', brand: 'NVIDIA', type: 'مجزا (اقتصادی جدیدتر)', vram: '4GB - 6GB GDDR6', tgp: '35W - 95W', tier: 'شروع بازی‌های جدیدتر با DLSS، تدوین Full HD و اتوکد' },
    { model: 'AMD Radeon RX 6550M / RX 6600M', brand: 'AMD', type: 'مجزا (اقتصادی RDNA 2)', vram: '4GB - 8GB GDDR6', tgp: '50W - 100W', tier: 'گیمینگ Full HD و تدوین سبک با ارزش خرید خوب' },
    { model: 'NVIDIA GeForce RTX 4050', brand: 'NVIDIA', type: 'مجزا (میان‌رده)', vram: '6GB GDDR6', tgp: '45W - 140W', tier: 'بازی‌های جدید با DLSS 3 و تدوین 4K' },
    { model: 'AMD Radeon RX 7600S / RX 7700S', brand: 'AMD', type: 'مجزا (میان‌رده RDNA 3)', vram: '8GB GDDR6', tgp: '50W - 100W', tier: 'بازی‌های روز 1080p/1440p و تدوین در لپ‌تاپ‌های AMD' },
    { model: 'NVIDIA GeForce RTX 4060', brand: 'NVIDIA', type: 'مجزا (بالارده)', vram: '8GB GDDR6', tgp: '35W - 140W', tier: 'استاندارد طلایی گیمینگ و تدوین حرفه‌ای' },
    { model: 'Apple M2 Pro / M3 Pro / M4 Pro', brand: 'Apple', type: 'یکپارچه حرفه‌ای', vram: '16GB - 36GB یکپارچه', tgp: 'بهینه و کم‌صدا', tier: 'تدوین سنگین، طراحی 3D و برنامه‌نویسی در مک‌بوک پرو' },
    { model: 'AMD Radeon RX 7900M / RX 9070 XT (دسکتاپ)', brand: 'AMD', type: 'مجزا (بالارده)', vram: '16GB GDDR6', tgp: '160W - 300W', tier: 'گیمینگ سنگین 1440p/4K و رندر با حافظه بالای ۱۶ گیگ' },
    { model: 'NVIDIA GeForce RTX 4070 / 5070', brand: 'NVIDIA', type: 'مجزا (بالارده)', vram: '8GB - 12GB GDDR6/7', tgp: '50W - 140W', tier: 'بازی‌های سنگین با کیفیت بالا، انیمیشن و هوش مصنوعی' },
    { model: 'NVIDIA RTX 2000 / 3000 Ada', brand: 'NVIDIA', type: 'مجزا (ورک‌استیشن)', vram: '8GB - 12GB ECC', tgp: '35W - 115W', tier: 'نرم‌افزارهای تخصصی مهندسی (SolidWorks, Revit)' },
    { model: 'Apple M3 Max / M4 Max', brand: 'Apple', type: 'یکپارچه فوق‌قوی', vram: '36GB - 128GB یکپارچه', tgp: 'بهینه', tier: 'تدوین سینمایی 8K، جلوه‌های ویژه و هوش مصنوعی' },
    { model: 'NVIDIA GeForce RTX 4080 / 5080', brand: 'NVIDIA', type: 'مجزا (پرچمدار)', vram: '12GB - 16GB GDDR6/7', tgp: '80W - 175W', tier: 'بازی 4K با بالاترین جزئیات و رندر سنگین' },
    { model: 'NVIDIA GeForce RTX 4090 / 5090', brand: 'NVIDIA', type: 'مجزا (نهایت قدرت)', vram: '16GB - 24GB GDDR6/7', tgp: '115W - 175W', tier: 'نهایت قدرت در دنیای لپ‌تاپ برای استودیوها و هوش مصنوعی' }
];
