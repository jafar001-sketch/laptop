/* داده‌های دایرةالمعارف ۲۲ برند لپ‌تاپ (۱۴ جهانی + ۸ اصیل ژاپنی) */

window.brandCatLabels = {
    budget: { text: 'اقتصادی و روزمره', cls: 'badge-green' },
    business: { text: 'اداری و دانشجویی', cls: 'badge-blue' },
    gaming: { text: 'گیمینگ و سنگین', cls: 'badge-rose' },
    creator: { text: 'طراحی و مهندسی', cls: 'badge-purple' },
    luxury: { text: 'لوکس و فوق‌سبک', cls: 'badge-amber' },
    rugged: { text: 'فوق‌مقاوم و نظامی', cls: 'badge-amber' }
};

window.allBrandsData = [
    {
        nameEn: 'Apple', nameFa: 'اپل', country: 'USA', countryFa: 'آمریکا', flag: '🇺🇸',
        desc: 'سازنده سیستم‌عامل macOS و تراشه‌های اختصاصی سری M؛ مشهور به کیفیت ساخت یکپارچه و باتری بسیار بادوام.',
        series: [
            { name: 'MacBook Air', models: 'M1, M2, M3, M4 (13" / 15")', cat: 'luxury', desc: 'فوق‌سبک و بدون فن (کاملاً بی‌صدا) با شارژدهی ۱۵ تا ۱۸ ساعته.' },
            { name: 'MacBook Pro', models: '14" & 16" (M-Pro / M-Max)', cat: 'creator', desc: 'حرفه‌ای با نمایشگر فوق‌دقیق؛ انتخاب اول تدوین‌گران سینما و برنامه‌نویسان.' }
        ]
    },
    {
        nameEn: 'ASUS', nameFa: 'ایسوس', country: 'Taiwan', countryFa: 'تایوان', flag: '🇹🇼',
        desc: 'از محبوب‌ترین برندهای جهان و ایران با تنوع بالا در تمام رده‌های قیمتی.',
        series: [
            { name: 'VivoBook', models: 'X1504, S14/S15, Flip', cat: 'budget', desc: 'اقتصادی تا میان‌رده، سبک و جوان‌پسند برای دانشجو و خانه.' },
            { name: 'ZenBook', models: 'ZenBook 14 OLED, Duo', cat: 'luxury', desc: 'تمام‌فلزی، بسیار باریک و لوکس با نمایشگر OLED.' },
            { name: 'TUF Gaming', models: 'A15, F15, A16', cat: 'gaming', desc: 'گیمینگ اقتصادی و مقاوم با استاندارد نظامی و ارزش خرید بالا.' },
            { name: 'ROG (Republic of Gamers)', models: 'Strix, Zephyrus, Flow', cat: 'gaming', desc: 'پرچمدار گیمینگ ایسوس با نهایت قدرت و خنک‌کننده پیشرفته.' },
            { name: 'ProArt & ExpertBook', models: 'ProArt P16, ExpertBook B9', cat: 'creator', desc: 'سری تخصصی طراحان گرافیک (ProArt) و مدیران سازمانی (ExpertBook).' }
        ]
    },
    {
        nameEn: 'Lenovo', nameFa: 'لنوو', country: 'China', countryFa: 'چین / آمریکا', flag: '🇨🇳🇺🇸',
        desc: 'بزرگ‌ترین سازنده لپ‌تاپ دنیا؛ دارنده سری تجاری افسانه‌ای ThinkPad (با ریشه IBM).',
        series: [
            { name: 'IdeaPad', models: 'Slim 3, Slim 5, Flex 5', cat: 'budget', desc: 'پرفروش‌ترین سری اقتصادی و دانشجویی لنوو.' },
            { name: 'ThinkPad', models: 'E, L, T, X1 Carbon, P', cat: 'business', desc: 'افسانه‌ای در کیفیت کیبورد، امنیت و استحکام بدنه برای برنامه‌نویسان و سازمان‌ها.' },
            { name: 'ThinkBook', models: 'ThinkBook 14 / 16', cat: 'business', desc: 'بدنه فلزی مدرن برای کسب‌وکارهای کوچک و اداری.' },
            { name: 'LOQ & Legion', models: 'LOQ 15, Legion 5 / Pro 7', cat: 'gaming', desc: 'LOQ گیمینگ اقتصادی و Legion گیمینگ حرفه‌ای با خنک‌کنندگی عالی.' },
            { name: 'Yoga', models: 'Yoga 7i, 9i, Slim 7', cat: 'luxury', desc: 'لوکس، باریک و اغلب ۳۶۰ درجه لمسی همراه با قلم.' }
        ]
    },
    {
        nameEn: 'HP', nameFa: 'اچ‌پی', country: 'USA', countryFa: 'آمریکا', flag: '🇺🇸',
        desc: 'غول باسابقه آمریکایی در سیلیکون‌ولی با طراحی زیبا در سری‌های خانگی و امنیت بالا در سری‌های اداری.',
        series: [
            { name: 'HP Essential / 250 G', models: '250 G9/G10, 15s', cat: 'budget', desc: 'مدل‌های اقتصادی برای حسابداری، تایپ و امور اداری ساده.' },
            { name: 'Pavilion', models: 'Pavilion 15, Aero 13', cat: 'budget', desc: 'میان‌رده خانگی و دانشجویی محبوب با وزن مناسب.' },
            { name: 'Envy & Spectre', models: 'Envy x360, Spectre x360', cat: 'luxury', desc: 'بدنه تمام‌فلزی لوکس و لمسی برای تولید محتوا و مدیران.' },
            { name: 'Victus & Omen', models: 'Victus 15/16, Omen 16/17', cat: 'gaming', desc: 'Victus گیمینگ خوش‌قیمت و Omen گیمینگ حرفه‌ای اچ‌پی است.' },
            { name: 'ProBook, EliteBook & ZBook', models: 'ProBook 450, EliteBook 840, ZBook Fury', cat: 'business', desc: 'سری‌های سازمانی مقاوم و ورک‌استیشن‌های مهندسی ZBook.' }
        ]
    },
    {
        nameEn: 'Dell', nameFa: 'دل', country: 'USA', countryFa: 'آمریکا', flag: '🇺🇸',
        desc: 'برند معتبر تگزاس آمریکا، مشهور به دوام بالا، خدمات سازمانی و طراحی بدون حاشیه XPS.',
        series: [
            { name: 'Inspiron & Vostro', models: 'Inspiron 15, Vostro 3520', cat: 'budget', desc: 'اقتصادی و عمومی برای خانه، دانشجو و کسب‌وکارهای کوچک.' },
            { name: 'Latitude', models: 'Latitude 5440 / 7440', cat: 'business', desc: 'سری تجاری و سازمانی جان‌سخت دل.' },
            { name: 'XPS', models: 'XPS 13, 14, 15, 16', cat: 'luxury', desc: 'پرچمدار لوکس دل با بدنه آلومینیوم و فیبر کربن.' },
            { name: 'G-Series & Alienware', models: 'Dell G15, Alienware m16/m18', cat: 'gaming', desc: 'G15 گیمینگ اقتصادی و Alienware برند افسانه‌ای گیمینگ دل است.' },
            { name: 'Precision', models: 'Precision 3000 / 5000 / 7000', cat: 'creator', desc: 'ورک‌استیشن‌های تخصصی مهندسی و رندرینگ سنگین.' }
        ]
    },
    {
        nameEn: 'Acer', nameFa: 'ایسر', country: 'Taiwan', countryFa: 'تایوان', flag: '🇹🇼',
        desc: 'برند تایوانی معروف به ارائه سخت‌افزار قوی‌تر با قیمت اقتصادی‌تر نسبت به رقبا.',
        series: [
            { name: 'Aspire', models: 'Aspire 3, 5, 7, Vero', cat: 'budget', desc: 'اقتصادی و همه‌کاره برای کارهای روزمره و دانشجویی.' },
            { name: 'Swift', models: 'Swift Go, Swift X, Edge', cat: 'luxury', desc: 'فوق‌سبک، فلزی و باریک با باتری بادوام.' },
            { name: 'Nitro & Predator', models: 'Nitro V 15, Predator Helios 16', cat: 'gaming', desc: 'Nitro پرفروش‌ترین گیمینگ اقتصادی و Predator پرچمدار گیمینگ ایسر است.' }
        ]
    },
    {
        nameEn: 'MSI', nameFa: 'ام‌اس‌آی', country: 'Taiwan', countryFa: 'تایوان', flag: '🇹🇼',
        desc: 'متخصص سخت‌افزار و گیمینگ با تمرکز ویژه روی قدرت گرافیک و خنک‌کنندگی.',
        series: [
            { name: 'Modern & Prestige', models: 'Modern 14/15, Prestige 14/16', cat: 'business', desc: 'Modern اقتصادی و سبک؛ Prestige سری مدیریتی و لوکس.' },
            { name: 'Thin / Cyborg / Katana', models: 'Cyborg 15, Katana 15', cat: 'gaming', desc: 'گیمینگ اقتصادی و میان‌رده با قیمت رقابتی.' },
            { name: 'Vector / Raider / Titan', models: 'Raider GE78, Titan 18 HX', cat: 'gaming', desc: 'پرچمداران فوق‌قوی گیمینگ MSI با بالاترین وات گرافیک.' },
            { name: 'Creator', models: 'Creator Z16 / Z17 HX', cat: 'creator', desc: 'بدنه فلزی CNC و نمایشگر لمسی دقیق برای طراحان.' }
        ]
    },
    {
        nameEn: 'Microsoft', nameFa: 'مایکروسافت', country: 'USA', countryFa: 'آمریکا', flag: '🇺🇸',
        desc: 'سازنده ویندوز با خانواده Surface که بالاترین هماهنگی سخت‌افزار و ویندوز را دارد.',
        series: [
            { name: 'Surface Laptop & Pro', models: 'Surface Laptop 6/7, Surface Pro 10/11', cat: 'luxury', desc: 'طراحی مینیمال، نمایشگر تمام‌لمسی با نسبت تصویر ۳:۲ و کیبورد عالی.' }
        ]
    },
    {
        nameEn: 'Samsung', nameFa: 'سامسونگ', country: 'Korea', countryFa: 'کره جنوبی', flag: '🇰🇷',
        desc: 'لپ‌تاپ‌های فوق‌باریک با بهترین نمایشگرهای AMOLED و هماهنگی کامل با گوشی‌های گلکسی.',
        series: [
            { name: 'Galaxy Book', models: 'Book 4 / 5 Pro, Pro 360, Ultra', cat: 'luxury', desc: 'بسیار باریک، نمایشگر AMOLED خیره‌کننده و وزن سبک.' }
        ]
    },
    {
        nameEn: 'LG', nameFa: 'ال‌جی', country: 'Korea', countryFa: 'کره جنوبی', flag: '🇰🇷',
        desc: 'رکورددار جهانی ساخت لپ‌تاپ‌های بسیار سبک با باتری‌های حجیم.',
        series: [
            { name: 'LG Gram', models: 'Gram 14, 15, 16, 17, SuperSlim', cat: 'luxury', desc: 'وزن زیر ۱ کیلوگرم حتی در سایز ۱۶ اینچ همراه با شارژدهی طولانی.' }
        ]
    },
    {
        nameEn: 'Razer', nameFa: 'ریزر', country: 'Singapore', countryFa: 'سنگاپور / آمریکا', flag: '🇸🇬🇺🇸',
        desc: 'مشهور به «اپلِ دنیای گیمینگ»؛ بدنه آلومینیومی یکپارچه مشکی و بسیار لوکس.',
        series: [
            { name: 'Razer Blade', models: 'Blade 14, 15, 16, 18', cat: 'gaming', desc: 'باریک، تمام‌فلزی، گران‌قیمت و فوق‌العاده قدرتمند برای گیمرها و تدوین‌گران.' }
        ]
    },
    {
        nameEn: 'Gigabyte / AORUS', nameFa: 'گیگابایت', country: 'Taiwan', countryFa: 'تایوان', flag: '🇹🇼',
        desc: 'تولیدکننده بزرگ قطعات کامپیوتر در تایوان با لپ‌تاپ‌های گیمینگ و طراحی.',
        series: [
            { name: 'G-Series & AORUS', models: 'Gigabyte G5/G6, AORUS 15/16X', cat: 'gaming', desc: 'G5 اقتصادی و AORUS سری حرفه‌ای گیمینگ گیگابایت است.' },
            { name: 'AERO', models: 'AERO 14 / 16 OLED', cat: 'creator', desc: 'مخصوص طراحان و تولیدکنندگان محتوا با نمایشگر کالیبره.' }
        ]
    },
    {
        nameEn: 'Huawei', nameFa: 'هوآوی', country: 'China', countryFa: 'چین', flag: '🇨🇳',
        desc: 'لپ‌تاپ‌های ویندوزی تمام‌فلزی با طراحی شبیه مک‌بوک و قیمت منطقی.',
        series: [
            { name: 'MateBook', models: 'MateBook D14, D16, 14, X Pro', cat: 'business', desc: 'بدنه فلزی خوش‌ساخت برای کارهای اداری، دانشجویی و مدیریتی.' }
        ]
    },
    {
        nameEn: 'Xiaomi / Redmi', nameFa: 'شیائومی', country: 'China', countryFa: 'چین', flag: '🇨🇳',
        desc: 'ارائه سخت‌افزار قوی و بدنه آلومینیومی با قیمت رقابتی.',
        series: [
            { name: 'RedmiBook & Xiaomi Book', models: 'RedmiBook 14/16, Book Pro', cat: 'budget', desc: 'خوش‌قیمت و باکیفیت برای دانشجویان و کارهای روزمره.' }
        ]
    },
    /* ۸ برند اصیل ژاپنی */
    {
        nameEn: 'Sony / VAIO', nameFa: 'سونی / وایو', country: 'Japan', countryFa: 'ژاپن', flag: '🇯🇵',
        desc: 'برند اصیل ژاپنی (قبلاً زیرمجموعه سونی و اکنون مستقل در ژاپن) با طراحی کلاسیک و دقیق.',
        series: [
            { name: 'VAIO SX / Z / FE', models: 'VAIO SX14, VAIO Z, FE15', cat: 'luxury', desc: 'سری SX و Z فوق‌سبک با بدنه فیبر کربن ساخت ژاپن؛ سری FE اقتصادی‌تر است.' }
        ]
    },
    {
        nameEn: 'Fujitsu', nameFa: 'فوجیتسو', country: 'Japan', countryFa: 'ژاپن', flag: '🇯🇵',
        desc: 'از قدیمی‌ترین شرکت‌های فناوری ژاپن؛ رکورددار سبک‌ترین لپ‌تاپ‌های ۱۴ اینچی جهان.',
        series: [
            { name: 'LIFEBOOK UH', models: 'UH-X, UH90, UH75 (زیر ۷۰۰ گرم)', cat: 'luxury', desc: 'سبک‌ترین لپ‌تاپ‌های ۱۴ اینچی دنیا (حدود ۶۳۴ تا ۸۵۰ گرم) با پورت‌های کامل.' },
            { name: 'LIFEBOOK U / E / A & FMV', models: 'U9313, E5513, FMV Note', cat: 'business', desc: 'لپ‌تاپ‌های اداری بسیار بادوام ساخت ژاپن (بسیار محبوب در بازار استوک).' }
        ]
    },
    {
        nameEn: 'Toshiba / Dynabook', nameFa: 'توشیبا / داینابوک', country: 'Japan', countryFa: 'ژاپن', flag: '🇯🇵',
        desc: 'مخترع اولین لپ‌تاپ تجاری دنیا (۱۹۸۵)؛ بخش لپ‌تاپ آن اکنون با نام رسمی Dynabook فعالیت می‌کند.',
        series: [
            { name: 'Portégé & Tecra', models: 'Portégé X30L/X40, Tecra A50', cat: 'business', desc: 'Portégé فوق‌سبک و مدیریتی و Tecra اداری و مهندسی مقاوم است.' },
            { name: 'Satellite Pro & dynabook G', models: 'Satellite Pro C50, dynabook G83', cat: 'budget', desc: 'مدل‌های اقتصادی و روزمره (G83 در ژاپن وزن زیر ۹۰۰ گرم دارد).' }
        ]
    },
    {
        nameEn: 'NEC', nameFa: 'ان‌ای‌سی', country: 'Japan', countryFa: 'ژاپن', flag: '🇯🇵',
        desc: 'از غول‌های تاریخی ژاپن (تأسیس ۱۸۹۹)؛ بسیار پرفروش در بازار داخلی و استوک ژاپن.',
        series: [
            { name: 'LAVIE & NEXTREME', models: 'LAVIE N15, NEXTREME Carbon', cat: 'luxury', desc: 'LAVIE سری خانگی/دانشجویی و NEXTREME سری فوق‌سبک فیبر کربن زیر ۹۰۰ گرم است.' },
            { name: 'VersaPro', models: 'VersaPro UltraLite Type-VC / VM', cat: 'business', desc: 'سری تجاری و سازمانی جان‌سخت NEC با تست‌های کیفی ژاپنی.' }
        ]
    },
    {
        nameEn: 'Panasonic', nameFa: 'پاناسونیک', country: 'Japan', countryFa: 'ژاپن', flag: '🇯🇵',
        desc: 'پادشاه لپ‌تاپ‌های ضدضربه نظامی در جهان و محبوب‌ترین لپ‌تاپ مدیریتی در ژاپن.',
        series: [
            { name: 'Toughbook', models: 'CF-33, FZ-55, FZ-40', cat: 'rugged', desc: 'فوق‌مقاوم نظامی، ضدآب، ضدگردوغبار و مقاوم در برابر سقوط برای پروژه‌های صنعتی و میدانی.' },
            { name: "Let's Note", models: 'CF-SV1, CF-FV4, SR', cat: 'business', desc: 'فوق‌سبک، مقاوم در برابر فشار ۱۰۰ کیلوگرم و دارای باتری قابل تعویض؛ محبوب مدیران ژاپن.' }
        ]
    },
    {
        nameEn: 'Frontier', nameFa: 'فرانتیر (KOUZIRO)', country: 'Japan', countryFa: 'ژاپن', flag: '🇯🇵',
        desc: 'تولیدکننده تخصصی سیستم‌ها و لپ‌تاپ‌های سفارشی (BTO) در استان یاماگوچی ژاپن.',
        series: [
            { name: 'FR / FRN / FRT Series', models: 'FRNS, FRNL, FRT', cat: 'budget', desc: 'لپ‌تاپ‌های مونتاژ ژاپن اقتصادی و اداری با ارزش خرید بالا.' },
            { name: 'FRG Gaming Series', models: 'FRGKC, FRGN, FRGB', cat: 'gaming', desc: 'سری گیمینگ و رندرینگ سفارشی‌سازی‌شده در ژاپن.' }
        ]
    },
    {
        nameEn: 'EPSON', nameFa: 'اپسون (Epson Direct)', country: 'Japan', countryFa: 'ژاپن', flag: '🇯🇵',
        desc: 'بخش کامپیوتر اپسون در ژاپن که به دوام بالا و خدمات سریع سازمانی شهرت دارد.',
        series: [
            { name: 'Endeavor NA / NJ / NY', models: 'Endeavor NA521E, NJ4500E, Pro9100', cat: 'business', desc: 'سری‌های اداری، سبک و ایستگاه‌های کاری صنعتی اپسون در بازار ژاپن.' }
        ]
    },
    {
        nameEn: 'Diginnos / Thirdwave', nameFa: 'دیجینوس (Dospara)', country: 'Japan', countryFa: 'ژاپن', flag: '🇯🇵',
        desc: 'برند اختصاصی فروشگاه‌های بزرگ کامپیوتر Dospara ژاپن؛ بسیار معروف در بین گیمرها و انیماتورها.',
        series: [
            { name: 'GALLERIA', models: 'GALLERIA RL5, RL7, XL7', cat: 'gaming', desc: 'یکی از پرفروش‌ترین برندهای لپ‌تاپ گیمینگ در ژاپن.' },
            { name: 'raytrek & Altair/Critea', models: 'raytrek R5/R7, Critea DX', cat: 'creator', desc: 'raytrek مخصوص طراحان مانگا و انیمیشن و Critea سری اقتصادی/استوک ژاپن است.' }
        ]
    }
];
