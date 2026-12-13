/* داده‌های کامل پسوندها، نمونه‌های رمزگشا و جدول نسل‌های پردازنده */

window.cpuSuffixesData = [
    /* ===== سری‌های گرافیکی G1 / G4 / G7 اینتل ===== */
    {
        vendor: 'Intel',
        group: 'laptop',
        code: 'G1',
        badgeCls: 'badge-amber',
        subtitle: 'Ice Lake • گرافیک پایه (۳۲ واحد)',
        title: 'کم‌مصرف با گرافیک مجتمع پایه (UHD G1)',
        desc: 'در پردازنده‌های نسل ۱۰ لپ‌تاپ اینتل (Ice Lake) استفاده شده و ضعیف‌ترین سطح گرافیک آنبرد آن نسل است. برای وب‌گردی، آفیس، فیلم و کار دانشجویی خوب است اما برای بازی و تدوین مناسب نیست.',
        example: 'Core i3-1005G1 / i5-1035G1'
    },
    {
        vendor: 'Intel',
        group: 'laptop',
        code: 'G4',
        badgeCls: 'badge-blue',
        subtitle: 'Ice Lake • گرافیک میان‌رده (۴۸ واحد)',
        title: 'گرافیک مجتمع Iris Plus متوسط',
        desc: 'یک پله قوی‌تر از G1 در نسل ۱۰ اینتل؛ برای فتوشاپ سبک، نمایش 4K و بازی‌های خیلی سبک قدیمی‌تر عملکرد بهتری نسبت به G1 دارد.',
        example: 'Core i5-1035G4'
    },
    {
        vendor: 'Intel',
        group: 'laptop',
        code: 'G7',
        badgeCls: 'badge-purple',
        subtitle: 'Ice Lake / Tiger Lake • گرافیک قوی (۶۴ تا ۹۶ واحد)',
        title: 'قوی‌ترین گرافیک مجتمع نسل ۱۰ و ۱۱ (Iris Plus / Iris Xe)',
        desc: 'در نسل ۱۰ (Iris Plus G7) و به‌ویژه نسل ۱۱ (Iris Xe G7) حدود دو برابر سریع‌تر از G1 است. انتخاب بسیار بهتری برای طراحی سبک، ادیت عکس و ویدیوهای Full HD است.',
        example: 'Core i7-1065G7 / i5-1135G7 / i7-1165G7'
    },

    /* ===== پسوندهای رایج لپ‌تاپ اینتل ===== */
    {
        vendor: 'Intel',
        group: 'laptop',
        code: 'U',
        badgeCls: 'badge-blue',
        subtitle: 'Ultra-low Power (۱۵ وات)',
        title: 'کم‌مصرف، خنک و با شارژدهی عالی',
        desc: 'متداول‌ترین پسوند در لپ‌تاپ‌های باریک، دانشجویی و اداری. باتری بسیار خوبی نگه می‌دارد و فن صدا ندارد؛ مناسب وب‌گردی، آفیس، کلاس آنلاین و حمل‌ونقل زیاد.',
        example: 'Core i5-1235U / i7-1355U'
    },
    {
        vendor: 'Intel',
        group: 'laptop',
        code: 'P',
        badgeCls: 'badge-purple',
        subtitle: 'Performance Thin (۲۸ وات)',
        title: 'متعادل بین قدرت و باریکی بدنه',
        desc: 'پل ارتباطی بین سری U و H؛ در نسل ۱۲ و ۱۳ اینتل معرفی شد. هم برای برنامه‌نویسی و کارهای نیمه‌سنگین عالی است و هم لپ‌تاپ سبک و خوش‌دست می‌ماند.',
        example: 'Core i5-1340P / i7-1360P'
    },
    {
        vendor: 'Intel',
        group: 'laptop',
        code: 'H',
        badgeCls: 'badge-rose',
        subtitle: 'High Performance (۴۵ وات)',
        title: 'پرقدرت برای گیمینگ، تدوین و رندرینگ',
        desc: 'قدرت پردازشی بالا با توان حرارتی ۴۵ وات به بالا. نیاز به خنک‌کننده قوی‌تر دارد و باتری را سریع‌تر از سری U خالی می‌کند.',
        example: 'Core i7-13700H / Ultra 7 155H'
    },
    {
        vendor: 'Intel',
        group: 'laptop',
        code: 'HX / HK',
        badgeCls: 'badge-rose',
        subtitle: 'Extreme / Unlocked Mobile',
        title: 'نهایت قدرت در لپ‌تاپ (قابل اورکلاک)',
        desc: 'HX عملاً تراشه دسکتاپ داخل شاسی لپ‌تاپ گیمینگ یا ورک‌استیشن است (بیشترین هسته و مصرف). HK هم در نسل‌های قبل نسخه ضریب باز لپ‌تاپ بود.',
        example: 'Core i9-14900HX / i7-7820HK'
    },
    {
        vendor: 'Intel',
        group: 'laptop',
        code: 'V',
        badgeCls: 'badge-green',
        subtitle: 'Lunar Lake • Ultra Series 2',
        title: 'فوق‌بهینه با رم یکپارچه روی تراشه',
        desc: 'نسل جدید Core Ultra سری ۲۰۰ مخصوص لپ‌تاپ‌های فوق‌سبک با شارژدهی شبیه مک‌بوک و NPU قوی. نکته مهم: رم ۱۶ یا ۳۲ گیگابایتی روی خود پکیج CPU لحیم شده و قابل ارتقا نیست.',
        example: 'Core Ultra 7 258V / Ultra 5 226V'
    },
    {
        vendor: 'Intel',
        group: 'laptop',
        code: 'Y',
        badgeCls: 'badge-slate',
        subtitle: 'Extremely Low Power (۵ تا ۷ وات)',
        title: 'بسیار کم‌مصرف و بدون فن (قدیمی‌تر)',
        desc: 'در تبلت‌های ویندوزی و اولترابوک‌های کاملاً بی‌فن (مثل برخی مدل‌های Surface و MacBook قدیمی) استفاده شده است. برای کارهای خیلی سبک مناسب است.',
        example: 'Core i5-8200Y / i7-8500Y'
    },
    {
        vendor: 'Intel',
        group: 'legacy',
        code: 'M / MQ / HQ',
        badgeCls: 'badge-slate',
        subtitle: 'لپ‌تاپ‌های نسل ۱ تا ۷ اینتل',
        title: 'سری‌های قدیمی و استوک بازار',
        desc: 'M: دوهسته‌ای قدیمی (قابل تعویض روی سوکت) • MQ: چهارهسته‌ای قابل تعویض (مثل i7-4700MQ) • HQ: چهارهسته‌ای پرقدرت لحیم‌شده روی مادربرد (نسل ۴ تا ۷، بسیار رایج در استوک).',
        example: 'i5-3210M / i7-4700MQ / i7-7700HQ'
    },
    {
        vendor: 'Intel',
        group: 'legacy',
        code: 'N-Series',
        badgeCls: 'badge-amber',
        subtitle: 'جایگزین جدید Celeron / Pentium',
        title: 'اقتصادی و پایه برای مینی‌پی‌سی و لپ‌تاپ ارزان',
        desc: 'مصرف بسیار کم و قیمت پایین برای کارهای روزمره سبک، آموزش آنلاین، صندوق فروشگاه و مینی‌پی‌سی‌های خانگی. برای تدوین و بازی ساخته نشده‌اند.',
        example: 'Intel N100 / N200 / Core i3-N305'
    },
    {
        vendor: 'Intel',
        group: 'legacy',
        code: 'Celeron / Pentium / Atom',
        badgeCls: 'badge-slate',
        subtitle: 'سری‌های اقتصادی و پایه اینتل (تا ۲۰۲۲)',
        title: 'مناسب فقط کارهای خیلی سبک روزمره',
        desc: 'Atom: ضعیف‌ترین و کم‌مصرف‌ترین (تبلت و نت‌بوک قدیمی). Celeron: پایه‌ترین پردازنده لپ‌تاپ و کیس ارزان. Pentium (Gold / Silver): یک پله قوی‌تر از Celeron و کمی ضعیف‌تر از Core i3. از ۲۰۲۳ با سری N جایگزین شدند.',
        example: 'Celeron N4020 / Pentium Gold 7505'
    },
    {
        vendor: 'Intel',
        group: 'legacy',
        code: 'Core M / Xeon',
        badgeCls: 'badge-purple',
        subtitle: 'بدون فن (Core M) و سرور (Xeon)',
        title: 'دو خانواده‌ی خاص اینتل',
        desc: 'Core M (m3 / m5 / m7): بسیار کم‌مصرف و بدون فن برای اولترابوک‌ها و تبلت‌های سبک قدیمی. Xeon: پردازنده بسیار بادوام سرور و ایستگاه‌های کاری مهندسی با پشتیبانی از رم ECC (ضدخطا).',
        example: 'Core m3-8100Y / Xeon E5-2680'
    },

    /* ===== پسوندهای دسکتاپ اینتل ===== */
    {
        vendor: 'Intel',
        group: 'desktop',
        code: 'K / KF',
        badgeCls: 'badge-amber',
        subtitle: 'مخصوص دسکتاپ (کیس)',
        title: 'ضریب باز برای اورکلاک (و F بدون گرافیک داخلی)',
        desc: 'K قابلیت اورکلاک و فرکانس بالاتر دارد. F یعنی فاقد گرافیک آنبرد است (حتماً باید کارت گرافیک مجزا داشته باشید). KF هر دو ویژگی را با هم دارد و معمولاً ارزان‌تر از K است.',
        example: 'Core i7-14700K / i9-14900KF'
    },
    {
        vendor: 'Intel',
        group: 'desktop',
        code: 'F / T / S',
        badgeCls: 'badge-amber',
        subtitle: 'نسخه‌های ویژه دسکتاپ',
        title: 'بدون گرافیک (F)، کم‌مصرف (T)، سری دسکتاپ (S)',
        desc: 'F: بدون گرافیک مجتمع (بهترین ارزش خرید برای سیستم گیمینگ) • T: کم‌مصرف ۳۵ وات برای مینی‌کیس و اداری • S: در Core Ultra سری ۲۰۰ به معنی نسخه دسکتاپ است (در نسل‌های قدیمی‌تر کم‌مصرف).',
        example: 'i5-13400F / i5-12400T / Ultra 7 265S'
    },

    /* ===== پسوندهای AMD Ryzen ===== */
    {
        vendor: 'AMD',
        group: 'laptop',
        code: 'U / HS / H / HX',
        badgeCls: 'badge-rose',
        subtitle: 'رده‌بندی مصرف در لپ‌تاپ‌های Ryzen',
        title: 'مشابه اینتل اما با بهینه‌سازی HS',
        desc: 'U: کم‌مصرف و باتری‌محور • HS: پرقدرت اما کم‌مصرف‌تر از H (عالی برای لپ‌تاپ‌های باریک قدرتمند) • H: پرقدرت گیمینگ • HX: نهایت قدرت لپ‌تاپ‌های سنگین.',
        example: 'Ryzen 7 7840HS / 9 7945HX'
    },
    {
        vendor: 'AMD',
        group: 'desktop',
        code: 'X / XT / X3D',
        badgeCls: 'badge-rose',
        subtitle: 'دسکتاپ پرقدرت AMD',
        title: 'سرعت بالا و پادشاه گیمینگ (X3D)',
        desc: 'X: کلاک بالاتر از نسخه معمولی • XT: نسخه بهینه‌تر و کمی سریع‌تر • X3D: دارای حافظه کش سه‌بعدی (3D V-Cache) که در بازی‌ها بهترین عملکرد جهان را ارائه می‌دهد.',
        example: 'Ryzen 5 5600X / 7 7800X3D / 7 9800X3D'
    },
    {
        vendor: 'AMD',
        group: 'desktop',
        code: 'G / GE / F',
        badgeCls: 'badge-green',
        subtitle: 'APU (گرافیک قوی) یا بدون گرافیک',
        title: 'مناسب سیستم‌های بدون کارت گرافیک مجزا',
        desc: 'G و GE دارای گرافیک داخلی بسیار قوی (Radeon) هستند و بدون کارت گرافیک مجزا بازی‌های سبک/متوسط را اجرا می‌کنند. پسوند F مثل اینتل یعنی بدون گرافیک داخلی.',
        example: 'Ryzen 5 5600G / Ryzen 7 8700G / 5 7500F'
    },
    {
        vendor: 'AMD',
        group: 'laptop',
        code: 'PRO / Z1 / Z2',
        badgeCls: 'badge-purple',
        subtitle: 'سازمانی و کنسول دستی',
        title: 'امنیت سازمانی و تراشه کنسول‌های گیمینگ',
        desc: 'PRO: مخصوص لپ‌تاپ‌های تجاری مثل ThinkPad و EliteBook با امنیت پیشرفته. Z1/Z2 Extreme: تراشه‌های اختصاصی کنسول‌های دستی مانند ROG Ally و Legion Go.',
        example: 'Ryzen 7 PRO 7840U / Ryzen Z1 Extreme'
    },
    {
        vendor: 'AMD',
        group: 'legacy',
        code: 'Athlon / A-Series',
        badgeCls: 'badge-slate',
        subtitle: 'اقتصادی و قدیمی AMD',
        title: 'مناسب کارهای خیلی ساده و بودجه کم',
        desc: 'Athlon رقیب Celeron/Pentium اینتل برای وب‌گردی و تایپ ساده است. سری A و FX هم پردازنده‌های قدیمی‌تر قبل از Ryzen (عصر DDR3) هستند.',
        example: 'Athlon Gold 3150U / FX-8350'
    },
    {
        vendor: 'AMD',
        group: 'desktop',
        code: 'Ryzen AI / Threadripper',
        badgeCls: 'badge-purple',
        subtitle: 'هوش مصنوعی و ورک‌استیشن',
        title: 'نسل جدید لپ‌تاپ و ایستگاه کاری فوق‌قوی',
        desc: 'Ryzen AI (سری ۳۰۰ و ۴۰۰) نسل جدید لپ‌تاپ‌های AMD با واحد هوش مصنوعی NPU است. Threadripper هم مخصوص سیستم‌های بسیار حرفه‌ای رندرینگ و سرور است.',
        example: 'Ryzen AI 9 HX 370 / Threadripper 7970X'
    }
];

window.cpuPresets = {
    'Core i5-1035G1': {
        brand: 'Intel (اینتل)',
        tier: 'Core i5 (میان‌رده اقتصادی روزمره)',
        gen: 'نسل ۱۰ لپ‌تاپ (Ice Lake — اوت ۲۰۱۹)',
        suffix: 'G1 (ضعیف‌ترین سطح گرافیک مجتمع آن نسل — Intel UHD با ۳۲ واحد اجرایی)',
        verdict: 'برای کار اداری، دانشجویی، وب‌گردی و فیلم عالی است؛ ولی برای بازی و ادیت گرافیکی، مدل‌های G7 خیلی بهتر هستند.'
    },
    'Core i7-1065G7': {
        brand: 'Intel (اینتل)',
        tier: 'Core i7 (نسل ۱۰ کم‌مصرف با گرافیک قوی‌تر)',
        gen: 'نسل ۱۰ لپ‌تاپ (Ice Lake — اوت ۲۰۱۹)',
        suffix: 'G7 (بالاترین گرافیک مجتمع نسل ۱۰ — Intel Iris Plus با ۶۴ واحد اجرایی)',
        verdict: 'بسیار بهتر از سری G1 در پردازش تصویر، فتوشاپ و نمایشگرهای با وضوح بالا.'
    },
    'Core i7-1165G7': {
        brand: 'Intel (اینتل)',
        tier: 'Core i7 (نسل ۱۱ کم‌مصرف و محبوب)',
        gen: 'نسل ۱۱ لپ‌تاپ (Tiger Lake — سپتامبر ۲۰۲۰)',
        suffix: 'G7 (گرافیک بسیار خوب Intel Iris Xe با ۹۶ واحد اجرایی)',
        verdict: 'گزینه عالی در لپ‌تاپ‌های کارکرده و اداری تمیز با شارژدهی خوب و سرعت تک‌هسته‌ای بالا.'
    },
    'Core i5-1235U': {
        brand: 'Intel (اینتل)',
        tier: 'Core i5 (ایده‌آل برای ۹۰٪ کارهای روزمره و اداری)',
        gen: 'نسل ۱۲ (Alder Lake — عرضه ۲۰۲۲)',
        suffix: 'U (کم‌مصرف Ultra-low Power — شارژدهی عالی باتری و بدون داغ شدن)',
        verdict: 'بهترین انتخاب برای لپ‌تاپ‌های دانشجویی، اداری، حسابداری و حمل‌ونقل روزانه.'
    },
    'Core i7-13700H': {
        brand: 'Intel (اینتل)',
        tier: 'Core i7 (رده قدرت بالا و حرفه‌ای)',
        gen: 'نسل ۱۳ (Raptor Lake — عرضه اوایل ۲۰۲۳)',
        suffix: 'H (High Performance — نهایت سرعت در لپ‌تاپ برای بازی، تدوین و رندر)',
        verdict: 'مناسب لپ‌تاپ‌های گیمینگ، مهندسی و تدوین ویدیو؛ نیازمند سیستم خنک‌کننده قوی است.'
    },
    'Core Ultra 7 155H': {
        brand: 'Intel (اینتل)',
        tier: 'Core Ultra 7 (جایگزین جدید Core i7 با موتور هوش مصنوعی NPU)',
        gen: 'سری ۱ Core Ultra (Meteor Lake — دسامبر ۲۰۲۳)',
        suffix: 'H (پرقدرت همراه با گرافیک مجتمع قوی Intel Arc و مصرف بهینه)',
        verdict: 'عالی برای لپ‌تاپ‌های مدرن، باریک و قدرتمند برای کارهای حرفه‌ای و هوش مصنوعی.'
    },
    'Core Ultra 7 258V': {
        brand: 'Intel (اینتل)',
        tier: 'Core Ultra 7 (فوق‌کم‌مصرف نسل جدید)',
        gen: 'سری ۲ Core Ultra (Lunar Lake — سپتامبر ۲۰۲۴)',
        suffix: 'V (رم لحیم‌شده ۳۲GB روی پکیج + شارژدهی فوق‌العاده + NPU قدرتمند Copilot+)',
        verdict: 'رقیب مستقیم مک‌بوک ایر در شارژدهی باتری؛ برای برنامه‌نویسی و کار در سفر عالی است.'
    },
    'Core i9-14900KF': {
        brand: 'Intel (اینتل)',
        tier: 'Core i9 (پرچمدار دسکتاپ)',
        gen: 'نسل ۱۴ (Raptor Lake Refresh — اکتبر ۲۰۲۳)',
        suffix: 'KF (ضریب باز اورکلاک + بدون گرافیک داخلی؛ نیازمند کارت گرافیک مجزا)',
        verdict: 'غول پردازشی دسکتاپ برای رندرینگ سنگین، ایستگاه‌های کاری و گیمرهای حرفه‌ای.'
    },
    'Ryzen 7 7840HS': {
        brand: 'AMD (ای‌ام‌دی)',
        tier: 'Ryzen 7 (قدرت بالا و حرفه‌ای)',
        gen: 'سری ۷۰۰۰ لپ‌تاپ — رقم سوم «۴» یعنی معماری Zen 4 (عرضه ۲۰۲۳)',
        suffix: 'HS (پرقدرت و بهینه‌تر از H + دارای گرافیک مجتمع بسیار قوی Radeon 780M)',
        verdict: 'فوق‌العاده برای برنامه‌نویسی، طراحی و بازی‌های روز با مصرف باتری متعادل.'
    },
    'Ryzen 5 7520U': {
        brand: 'AMD (ای‌ام‌دی)',
        tier: 'Ryzen 5 اقتصادی (مراقب رقم سوم باشید!)',
        gen: 'سری ۷۰۰۰ ظاهری — اما رقم سوم «۲» یعنی معماری قدیمی‌تر Zen 2',
        suffix: 'U (بسیار کم‌مصرف و مناسب کارهای روزمره سبک)',
        verdict: 'هشدار خرید: گول عدد ۷۰۰۰ را نخورید! از نظر قدرت پردازشی ضعیف‌تر از Ryzen 5 5500U/7530U است.'
    },
    'Ryzen 5 5600X': {
        brand: 'AMD (ای‌ام‌دی)',
        tier: 'Ryzen 5 (محبوب‌ترین پردازنده اقتصادی دسکتاپ)',
        gen: 'سری ۵۰۰۰ دسکتاپ (Zen 3 — نوامبر ۲۰۲۰، سوکت AM4، رم DDR4)',
        suffix: 'X (کلاک بالاتر از نسخه معمولی؛ نیازمند کارت گرافیک مجزا)',
        verdict: 'یکی از خوش‌قیمت‌ترین انتخاب‌ها برای کیس گیمینگ و طراحی میان‌رده.'
    },
    'Ryzen 7 7800X3D': {
        brand: 'AMD (ای‌ام‌دی)',
        tier: 'Ryzen 7 (افسانه‌ای در گیمینگ دسکتاپ)',
        gen: 'سری ۷۰۰۰ دسکتاپ (Zen 4 — سوکت AM5، فقط رم DDR5)',
        suffix: 'X3D (کش سه‌بعدی 3D V-Cache برای حداکثر فریم در بازی)',
        verdict: 'بهترین گزینه تخصصی برای گیمرهای دسکتاپ با مصرف برق بهینه.'
    },
    'Ryzen AI 9 HX 370': {
        brand: 'AMD (ای‌ام‌دی)',
        tier: 'Ryzen AI 9 (پرچمدار جدید لپ‌تاپ AMD)',
        gen: 'سری AI 300 (Strix Point / Zen 5 — ژوئیه ۲۰۲۴)',
        suffix: 'HX (قدرت بسیار بالا + گرافیک آنبرد فوق‌قوی Radeon 890M + موتور هوش مصنوعی NPU)',
        verdict: 'رقیب جدی Core Ultra و Apple M Pro در لپ‌تاپ‌های باریک و حرفه‌ای.'
    },
    'Intel N100': {
        brand: 'Intel (اینتل)',
        tier: 'اقتصادی / پایه (جایگزین Celeron و Pentium)',
        gen: 'معماری Alder Lake-N (عرضه ژانویه ۲۰۲۳)',
        suffix: 'بدون پسوند (توان ۶ وات بسیار کم‌مصرف با ۴ هسته E-Core)',
        verdict: 'فقط برای وب‌گردی سبک، آفیس، مینی‌پی‌سی خانگی و صندوق فروشگاهی.'
    },
    'Celeron N4020': {
        brand: 'Intel (اینتل)',
        tier: 'Celeron (اقتصادی‌ترین و پایه‌ترین رده اینتل)',
        gen: 'معماری Gemini Lake Refresh (عرضه اواخر ۲۰۱۹)',
        suffix: 'سری N (فوق‌کم‌مصرف ۶ وات، ۲ هسته‌ای بدون فن)',
        verdict: 'فقط مناسب کارهای خیلی سبک مثل تایپ، ورد و ویدیو؛ با چندین تب مرورگر کُند می‌شود.'
    },
    'Pentium Gold 7505': {
        brand: 'Intel (اینتل)',
        tier: 'Pentium Gold (یک پله قوی‌تر از Celeron، زیر Core i3)',
        gen: 'معماری Tiger Lake (عرضه اواخر ۲۰۲۰)',
        suffix: 'Gold (در لپ‌تاپ و دسکتاپ‌های اقتصادی با گرافیک داخلی UHD)',
        verdict: 'برای کار اداری ساده، کلاس آنلاین و مرور وب روان، بهتر از Celeron عمل می‌کند.'
    },
    'Core m3-8100Y': {
        brand: 'Intel (اینتل)',
        tier: 'Core M (فوق‌کم‌مصرف برای دستگاه‌های بدون فن)',
        gen: 'معماری Amber Lake Y (عرضه اواخر ۲۰۱۸)',
        suffix: 'Y (مصرف فقط ۵ وات — کاملاً بی‌صدا و خنک)',
        verdict: 'مناسب تبلت‌های ویندوزی و لپ‌تاپ‌های خیلی باریک برای مطالعه و کار سبک.'
    },
    'Xeon E5-2680 v4': {
        brand: 'Intel (اینتل)',
        tier: 'Xeon (خانواده سرور و ایستگاه‌های کاری مهندسی)',
        gen: 'معماری Broadwell-EP (عرضه ۲۰۱۶)',
        suffix: 'E5 (چندهسته‌ای با پشتیبانی از رم ضدخطای ECC)',
        verdict: 'در سرورها و کیس‌های رندرینگ و مجازی‌سازی استفاده می‌شود؛ برای کار خانگی معمولی طراحی نشده است.'
    },
    'Apple M4': {
        brand: 'Apple (اپل)',
        tier: 'تراشه اختصاصی ARM با راندمان فوق‌العاده',
        gen: 'نسل چهارم Apple Silicon (عرضه ۲۰۲۴)',
        suffix: 'Unified Memory (رم و گرافیک یکپارچه داخل یک تراشه)',
        verdict: 'سرعت تک‌هسته‌ای بی‌رقیب، بی‌صدا بودن و شارژدهی ۱۵ تا ۱۸ ساعته در مک‌بوک.'
    }
};

window.generationsData = [
    { brand: 'Intel', series: 'Core Ultra سری ۳', genNum: 300, arch: 'Panther Lake / Wildcat Lake', socket: 'BGA / LGA 1851', release: 'سال ۲۰۲۶ (لپ‌تاپ و دسکتاپ)', sortYear: 2026.2, era: 'new', ramTags: ['DDR5', 'LPDDR5X'], ramDetail: 'DDR5 / LPDDR5X-8533+', example: 'Core Ultra X9 388H / Ultra 7 365' },
    { brand: 'AMD', series: 'Ryzen AI 400 (لپ‌تاپ)', genNum: 400, arch: 'Gorgon Point (Zen 5)', socket: 'FP8 (لپ‌تاپ)', release: '💻 اوایل ۲۰۲۶', sortYear: 2026.15, era: 'new', ramTags: ['DDR5', 'LPDDR5X'], ramDetail: 'LPDDR5X-8000 / DDR5-5600', example: 'Ryzen AI 9 HX 470' },
    { brand: 'Intel', series: 'Core Ultra سری ۲', genNum: 200, arch: 'Lunar Lake (200V) / Arrow Lake (200S/H)', socket: 'LGA 1851 / BGA', release: '💻 سپتامبر ۲۰۲۴ و ژانویه ۲۰۲۵ • 🖥️ اکتبر ۲۰۲۴', sortYear: 2024.9, era: 'new', ramTags: ['DDR5', 'LPDDR5X'], ramDetail: 'DDR5-6400 / LPDDR5X-8533 (پایان DDR4)', example: 'Core Ultra 7 265K / Ultra 7 258V' },
    { brand: 'AMD', series: 'Ryzen 9000 (دسکتاپ)', genNum: 9000, arch: 'Granite Ridge (Zen 5)', socket: 'AM5', release: '🖥️ اوت ۲۰۲۴', sortYear: 2024.65, era: 'new', ramTags: ['DDR5'], ramDetail: 'DDR5-5600 (فقط DDR5)', example: 'Ryzen 7 9800X3D / 5 9600X' },
    { brand: 'AMD', series: 'Ryzen AI 300 (لپ‌تاپ)', genNum: 300, arch: 'Strix Point (Zen 5)', socket: 'FP8 (فقط لپ‌تاپ)', release: '💻 ژوئیه ۲۰۲۴', sortYear: 2024.55, era: 'new', ramTags: ['DDR5', 'LPDDR5X'], ramDetail: 'LPDDR5X-7500 / DDR5-5600', example: 'Ryzen AI 9 HX 370' },
    { brand: 'Qualcomm', series: 'Snapdragon X Elite / Plus', genNum: 1000, arch: 'Oryon ARM (لپ‌تاپ ویندوزی)', socket: 'BGA (ARM64)', release: '💻 ژوئن ۲۰۲۴', sortYear: 2024.45, era: 'new', ramTags: ['LPDDR5X'], ramDetail: 'LPDDR5X-8448 (لحیم‌شده)', example: 'Snapdragon X Elite X1E-78-100' },
    { brand: 'Apple', series: 'Apple M4 / M4 Pro / Max', genNum: 4, arch: 'Apple Silicon ARM (۳ نانومتری)', socket: 'SoC یکپارچه', release: '💻 می تا نوامبر ۲۰۲۴', sortYear: 2024.85, era: 'new', ramTags: ['LPDDR5X'], ramDetail: 'Unified LPDDR5X (غیرقابل ارتقا)', example: 'Apple M4 / M4 Pro / M4 Max' },
    { brand: 'AMD', series: 'Ryzen 8000 (8040 / 8000G)', genNum: 8000, arch: 'Hawk Point / Phoenix (Zen 4)', socket: 'AM5 / FP7 / FP8', release: '💻 دسامبر ۲۰۲۳ • 🖥️ ژانویه ۲۰۲۴', sortYear: 2024.05, era: 'new', ramTags: ['DDR5', 'LPDDR5X'], ramDetail: 'DDR5-5200 / LPDDR5X-7500', example: 'Ryzen 7 8700G / 8845HS' },
    { brand: 'Intel', series: 'Core Ultra سری ۱', genNum: 100, arch: 'Meteor Lake (فقط لپ‌تاپ)', socket: 'BGA Type 3/4', release: '💻 دسامبر ۲۰۲۳ (فقط لپ‌تاپ)', sortYear: 2023.95, era: 'new', ramTags: ['DDR5', 'LPDDR5X'], ramDetail: 'DDR5-5600 / LPDDR5X-7467', example: 'Core Ultra 7 155H / Ultra 5 125H' },
    { brand: 'Apple', series: 'Apple M3 / M3 Pro / Max', genNum: 3, arch: 'Apple Silicon ARM (۳ نانومتری)', socket: 'SoC یکپارچه', release: '💻 اکتبر ۲۰۲۳ تا مارس ۲۰۲۴', sortYear: 2023.85, era: 'new', ramTags: ['LPDDR5'], ramDetail: 'Unified LPDDR5 (غیرقابل ارتقا)', example: 'Apple M3 / M3 Pro / M3 Max' },
    { brand: 'Intel', series: 'Core i نسل ۱۴', genNum: 14, arch: 'Raptor Lake Refresh', socket: 'LGA 1700 / BGA 1744', release: '🖥️ اکتبر ۲۰۲۳ • 💻 ژانویه ۲۰۲۴ (HX)', sortYear: 2023.8, era: 'new', ramTags: ['DDR5', 'DDR4'], ramDetail: 'DDR5-5600 و DDR4-3200 (دوگانه)', example: 'Core i7-14700K / i5-14400F' },
    { brand: 'Intel', series: 'سری N اقتصادی (N100 / N200)', genNum: 100, arch: 'Alder Lake-N (فقط هسته E)', socket: 'BGA 1264', release: '💻 ژانویه ۲۰۲۳', sortYear: 2023.05, era: 'new', ramTags: ['DDR5', 'DDR4', 'LPDDR5'], ramDetail: 'DDR4-3200 / DDR5-4800 / LPDDR5-4800', example: 'Intel N100 / N200 / i3-N305' },
    { brand: 'Intel', series: 'Core i نسل ۱۳', genNum: 13, arch: 'Raptor Lake', socket: 'LGA 1700 / BGA 1744', release: '🖥️ اکتبر ۲۰۲۲ • 💻 ژانویه ۲۰۲۳', sortYear: 2022.8, era: 'new', ramTags: ['DDR5', 'DDR4', 'LPDDR5'], ramDetail: 'DDR5-5600 / LPDDR5 / DDR4-3200', example: 'Core i5-13400F / i7-13700H' },
    { brand: 'AMD', series: 'Ryzen 7000', genNum: 7000, arch: 'Raphael / Dragon Range (Zen 4)', socket: 'AM5 / FL1', release: '🖥️ سپتامبر ۲۰۲۲ • 💻 ژانویه ۲۰۲۳', sortYear: 2022.75, era: 'new', ramTags: ['DDR5', 'LPDDR5'], ramDetail: 'DDR5-5200 / LPDDR5-6400', example: 'Ryzen 5 7600 / 7 7800X3D' },
    { brand: 'Apple', series: 'Apple M2 / M2 Pro / Max', genNum: 2, arch: 'Apple Silicon ARM (۵ نانومتری)', socket: 'SoC یکپارچه', release: '💻 ژوئن ۲۰۲۲ تا ژانویه ۲۰۲۳', sortYear: 2022.45, era: 'new', ramTags: ['LPDDR5'], ramDetail: 'Unified LPDDR5 (غیرقابل ارتقا)', example: 'Apple M2 / M2 Pro / M2 Max' },
    { brand: 'AMD', series: 'Ryzen 6000 (لپ‌تاپ)', genNum: 6000, arch: 'Rembrandt (Zen 3+)', socket: 'FP7 (فقط لپ‌تاپ)', release: '💻 ژانویه ۲۰۲۲ (فقط لپ‌تاپ)', sortYear: 2022.05, era: 'new', ramTags: ['DDR5', 'LPDDR5'], ramDetail: 'DDR5-4800 / LPDDR5-6400', example: 'Ryzen 7 6800H / 5 6600H' },
    { brand: 'Intel', series: 'Core i نسل ۱۲', genNum: 12, arch: 'Alder Lake (معماری هیبریدی)', socket: 'LGA 1700 / BGA 1744', release: '🖥️ نوامبر ۲۰۲۱ • 💻 ژانویه ۲۰۲۲', sortYear: 2021.9, era: 'new', ramTags: ['DDR5', 'DDR4', 'LPDDR5'], ramDetail: 'DDR5-4800 و DDR4-3200 (آغاز DDR5)', example: 'Core i5-12400F / i7-12700H' },
    { brand: 'Intel', series: 'Core i نسل ۱۱', genNum: 11, arch: 'Tiger Lake (G4/G7) / Rocket Lake', socket: 'LGA 1200 / BGA 1449', release: '💻 سپتامبر ۲۰۲۰ • 🖥️ مارس ۲۰۲۱', sortYear: 2021.2, era: 'mid', ramTags: ['DDR4', 'LPDDR4X'], ramDetail: 'DDR4-3200 / LPDDR4X-4266', example: 'Core i5-11400 / i7-1165G7' },
    { brand: 'AMD', series: 'Ryzen 5000', genNum: 5000, arch: 'Vermeer / Cezanne (Zen 3)', socket: 'AM4 / FP6', release: '🖥️ نوامبر ۲۰۲۰ • 💻 ژانویه ۲۰۲۱', sortYear: 2020.9, era: 'mid', ramTags: ['DDR4', 'LPDDR4X'], ramDetail: 'DDR4-3200 / LPDDR4X-4266', example: 'Ryzen 5 5600X / 7 5800X3D' },
    { brand: 'Apple', series: 'Apple M1 / M1 Pro / Max', genNum: 1, arch: 'Apple Silicon ARM (آغاز سری M)', socket: 'SoC یکپارچه', release: '💻 نوامبر ۲۰۲۰', sortYear: 2020.85, era: 'mid', ramTags: ['LPDDR4X'], ramDetail: 'Unified LPDDR4X-4266', example: 'Apple M1 / M1 Pro / M1 Max' },
    { brand: 'Intel', series: 'Core i نسل ۱۰', genNum: 10, arch: 'Ice Lake (G1/G4/G7) / Comet Lake', socket: 'LGA 1200 / BGA 1526', release: '💻 اوت ۲۰۱۹ • 🖥️ آوریل ۲۰۲۰', sortYear: 2020.3, era: 'mid', ramTags: ['DDR4', 'LPDDR4X', 'DDR3'], ramDetail: 'DDR4-2933 / LPDDR4X-3733 / LPDDR3', example: 'Core i5-1035G1 / i7-1065G7 / i5-10400F' },
    { brand: 'AMD', series: 'Ryzen 4000 (لپ‌تاپ / APU)', genNum: 4000, arch: 'Renoir (Zen 2)', socket: 'FP6 / AM4', release: '💻 مارس ۲۰۲۰ • 🖥️ ژوئیه ۲۰۲۰', sortYear: 2020.25, era: 'mid', ramTags: ['DDR4', 'LPDDR4X'], ramDetail: 'DDR4-3200 / LPDDR4X-4266', example: 'Ryzen 7 4800H / 5 4600G' },
    { brand: 'AMD', series: 'Ryzen 3000', genNum: 3000, arch: 'Matisse (Zen 2) / Picasso', socket: 'AM4 / FP5', release: '💻 ژانویه ۲۰۱۹ • 🖥️ ژوئیه ۲۰۱۹', sortYear: 2019.55, era: 'mid', ramTags: ['DDR4'], ramDetail: 'DDR4-3200', example: 'Ryzen 5 3600 / 7 3700X' },
    { brand: 'Intel', series: 'Core i نسل ۹', genNum: 9, arch: 'Coffee Lake Refresh', socket: 'LGA 1151 v2 / BGA 1440', release: '🖥️ اکتبر ۲۰۱۸ • 💻 آوریل ۲۰۱۹', sortYear: 2018.8, era: 'mid', ramTags: ['DDR4'], ramDetail: 'DDR4-2666', example: 'Core i7-9700K / i5-9400F' },
    { brand: 'AMD', series: 'Ryzen 2000', genNum: 2000, arch: 'Pinnacle Ridge (Zen+)', socket: 'AM4 / FP5', release: '🖥️ آوریل ۲۰۱۸ • 💻 اواخر ۲۰۱۷', sortYear: 2018.3, era: 'mid', ramTags: ['DDR4'], ramDetail: 'DDR4-2933', example: 'Ryzen 5 2600 / 7 2700X' },
    { brand: 'Intel', series: 'Core i نسل ۸', genNum: 8, arch: 'Coffee Lake / Kaby Lake R', socket: 'LGA 1151 v2 / BGA 1356', release: '💻 اوت ۲۰۱۷ • 🖥️ اکتبر ۲۰۱۷', sortYear: 2017.8, era: 'mid', ramTags: ['DDR4', 'DDR3'], ramDetail: 'DDR4-2666 / LPDDR3-2133', example: 'Core i5-8400 / i7-8550U' },
    { brand: 'AMD', series: 'Ryzen 1000', genNum: 1000, arch: 'Summit Ridge (Zen)', socket: 'AM4', release: '🖥️ مارس ۲۰۱۷ (آغاز DDR4 در AMD)', sortYear: 2017.2, era: 'mid', ramTags: ['DDR4'], ramDetail: 'DDR4-2666', example: 'Ryzen 5 1600 / 7 1700' },
    { brand: 'Intel', series: 'Core i نسل ۷', genNum: 7, arch: 'Kaby Lake', socket: 'LGA 1151 / BGA 1356', release: '💻 اوت ۲۰۱۶ • 🖥️ ژانویه ۲۰۱۷', sortYear: 2017.0, era: 'mid', ramTags: ['DDR4', 'DDR3'], ramDetail: 'DDR4-2400 / DDR3L-1600', example: 'Core i7-7700K / i7-7700HQ' },
    { brand: 'Intel', series: 'Core i نسل ۶', genNum: 6, arch: 'Skylake (شروع عصر DDR4)', socket: 'LGA 1151 / BGA 1356', release: '💻 و 🖥️ اوت تا سپتامبر ۲۰۱۵', sortYear: 2015.7, era: 'mid', ramTags: ['DDR4', 'DDR3'], ramDetail: 'DDR4-2133 / DDR3L-1600', example: 'Core i7-6700K / i5-6200U' },
    { brand: 'Intel', series: 'Core i نسل ۵', genNum: 5, arch: 'Broadwell', socket: 'LGA 1150 / BGA 1168', release: '💻 اواخر ۲۰۱۴ • 🖥️ ژوئن ۲۰۱۵', sortYear: 2015.4, era: 'old', ramTags: ['DDR3'], ramDetail: 'DDR3L-1600 / LPDDR3-1866', example: 'Core i7-5775C / i5-5200U' },
    { brand: 'Intel', series: 'Core i نسل ۴', genNum: 4, arch: 'Haswell', socket: 'LGA 1150 / BGA 1168', release: '💻 و 🖥️ ژوئن ۲۰۱۳', sortYear: 2013.45, era: 'old', ramTags: ['DDR3'], ramDetail: 'DDR3 / DDR3L-1600', example: 'Core i7-4790K / i7-4700MQ' },
    { brand: 'Intel', series: 'Core i نسل ۳', genNum: 3, arch: 'Ivy Bridge', socket: 'LGA 1155 / rPGA 988B', release: '💻 و 🖥️ آوریل ۲۰۱۲', sortYear: 2012.3, era: 'old', ramTags: ['DDR3'], ramDetail: 'DDR3 / DDR3L-1600', example: 'Core i7-3770K / i5-3210M' },
    { brand: 'AMD', series: 'FX / A-Series (قدیمی)', genNum: 0, arch: 'Bulldozer / Piledriver (قبل از Ryzen)', socket: 'AM3+ / FM2+', release: '۲۰۱۱ تا ۲۰۱۵', sortYear: 2012.0, era: 'old', ramTags: ['DDR3'], ramDetail: 'DDR3-1866 / DDR3-2133', example: 'FX-8350 / A10-7850K' },
    { brand: 'Intel', series: 'Core i نسل ۲', genNum: 2, arch: 'Sandy Bridge', socket: 'LGA 1155 / rPGA 988B', release: '💻 و 🖥️ ژانویه ۲۰۱۱', sortYear: 2011.05, era: 'old', ramTags: ['DDR3'], ramDetail: 'DDR3-1333', example: 'Core i7-2600K / i5-2400' },
    { brand: 'Intel', series: 'Core i نسل ۱', genNum: 1, arch: 'Nehalem / Westmere', socket: 'LGA 1156 / LGA 1366', release: 'نوامبر ۲۰۰۸ تا ژانویه ۲۰۱۰', sortYear: 2009.5, era: 'old', ramTags: ['DDR3'], ramDetail: 'DDR3-1066 / DDR3-1333', example: 'Core i7-920 / i5-750' },
    { brand: 'Intel', series: 'Pentium (Gold / Silver / Dual-Core)', genNum: 0, arch: 'معماری‌های مختلف اقتصادی اینتل', socket: 'LGA / BGA (بسته به نسل)', release: '۲۰۰۶ تا ۲۰۲۲ (بعداً سری N)', sortYear: 2020.5, era: 'mid', ramTags: ['DDR4', 'DDR3'], ramDetail: 'DDR3 / DDR4-2666 تا 3200', example: 'Pentium Gold 7505 / G7400 / N6000' },
    { brand: 'Intel', series: 'Celeron (سری N / J / G)', genNum: 0, arch: 'اقتصادی‌ترین خانواده اینتل', socket: 'BGA / LGA (بسته به نسل)', release: '۲۰۰۶ تا ۲۰۲۲ (بعداً سری N)', sortYear: 2019.8, era: 'mid', ramTags: ['DDR4', 'DDR3'], ramDetail: 'DDR3L / DDR4-2400 تا 2933', example: 'Celeron N4020 / N4500 / G5905' },
    { brand: 'AMD', series: 'Athlon (Gold / Silver / 3000G)', genNum: 0, arch: 'Zen / Dali (رقیب Celeron و Pentium)', socket: 'AM4 / FP5', release: '۲۰۱۸ تا ۲۰۲۳', sortYear: 2019.2, era: 'mid', ramTags: ['DDR4'], ramDetail: 'DDR4-2400 تا 2666', example: 'Athlon 3000G / Gold 3150U' },
    { brand: 'Intel', series: 'Core M (m3 / m5 / m7)', genNum: 0, arch: 'Broadwell-Y تا Amber Lake-Y (بدون فن)', socket: 'BGA (فوق‌کم‌مصرف ۵ وات)', release: '۲۰۱۴ تا ۲۰۱۹', sortYear: 2018.6, era: 'mid', ramTags: ['DDR3', 'DDR4'], ramDetail: 'LPDDR3-1866 / DDR3L', example: 'Core m3-8100Y / m5-6Y54' },
    { brand: 'Intel', series: 'Xeon (سرور و ایستگاه کاری)', genNum: 0, arch: 'E3 / E5 / W / Scalable', socket: 'LGA 2011 / 2066 / 4677', release: '۲۰۱۱ تا ۲۰۲۵ (همیشگی)', sortYear: 2021.0, era: 'new', ramTags: ['DDR5', 'DDR4', 'DDR3'], ramDetail: 'DDR3 / DDR4 / DDR5 ECC (ضدخطا)', example: 'Xeon E5-2680 v4 / W-10885M' },
    { brand: 'AMD', series: 'Ryzen Threadripper (ورک‌استیشن)', genNum: 0, arch: 'Zen تا Zen 4 (۲۴ تا ۹۶ هسته)', socket: 'sTRX4 / sTR5', release: '۲۰۱۷ تا ۲۰۲۵', sortYear: 2023.7, era: 'new', ramTags: ['DDR5', 'DDR4'], ramDetail: 'DDR4 / DDR5 چهار و هشت‌کاناله ECC', example: 'Threadripper 3960X / 7970X' },
    { brand: 'Intel', series: 'Atom (نت‌بوک و مینی‌دستگاه قدیمی)', genNum: 0, arch: 'Bonnell / Silvermont (فوق‌کم‌مصرف)', socket: 'BGA (لحیم‌شده)', release: '۲۰۰۸ تا ۲۰۱۶', sortYear: 2013.0, era: 'old', ramTags: ['DDR3'], ramDetail: 'DDR2 / DDR3L-1600', example: 'Atom x5-Z8350 / N2600' },
    { brand: 'Intel', series: 'Core 2 Duo / Quad', genNum: 0, arch: 'معماری Core (قبل از سری i)', socket: 'LGA 775', release: 'ژوئیه ۲۰۰۶ تا ۲۰۰۹', sortYear: 2007.5, era: 'old', ramTags: ['DDR3'], ramDetail: 'DDR2-800 (و اواخر DDR3-1333)', example: 'Core 2 Quad Q6600 / E8400' }
];
