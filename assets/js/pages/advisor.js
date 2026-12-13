/* منطق صفحه ۶: دستیار هوشمند خرید + چک‌لیست تعاملی تست لپ‌تاپ نو و استوک */

const CHECKLIST_KEY = 'laptop_hw_guide_checklist_v1';

const checklistItems = [
    { id: 'c1', title: 'تست صفحه نمایش و پیکسل سوخته', desc: 'در تصاویر تمام مشکی، سفید، قرمز، سبز و آبی به دنبال لکه نوری (Backlight Bleed) یا پیکسل خاموش بگردید.' },
    { id: 'c2', title: 'بررسی سلامت و درصد باتری (Battery Report)', desc: 'در ویندوز با دستور powercfg /batteryreport تعداد سیکل و ظرفیت واقعی باتری را با ظرفیت کارخانه مقایسه کنید.' },
    { id: 'c3', title: 'بررسی دقیق مشخصات واقعی در ویندوز', desc: 'در Task Manager و dxdiag مدل دقیق پردازنده (مثل G1/G7 یا U/H)، حجم رم، SSD و گرافیک را بخوانید و تمرین کنید.' },
    { id: 'c4', title: 'تست سلامت SSD (CrystalDiskInfo)', desc: 'میزان کارکرد و درصد سلامت (Health Status) هارد/SSD را بررسی کنید تا بالای ۹۰٪ باشد.' },
    { id: 'c5', title: 'بررسی دمای سیستم و صدای فن', desc: 'با چند دقیقه کار نیمه‌سنگین یا بنچمارک مطمئن شوید فن صدای غیرعادی (خرخر) ندارد و دستگاه بیش از حد داغ نمی‌شود.' },
    { id: 'c6', title: 'تست تمام کلیدهای کیبورد و تاچ‌پد', desc: 'یک سایت تست کیبورد آنلاین یا Notepad باز کنید و تمام کلیدها، بک‌لایت و کلیک‌های تاچ‌پد را امتحان کنید.' },
    { id: 'c7', title: 'تست تمام پورت‌ها (USB, HDMI, Type-C, صدا)', desc: 'فلش مموری، هندزفری و در صورت امکان کابل HDMI و شارژر را به تک‌تک درگاه‌ها وصل کنید.' },
    { id: 'c8', title: 'بررسی لولا، بدنه و وب‌کم', desc: 'درب لپ‌تاپ را چند بار باز و بسته کنید تا لولا لق نباشد؛ وب‌کم، میکروفون، اسپیکر و وای‌فای را هم تست کنید.' }
];

function loadChecked() {
    try {
        return JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '{}');
    } catch (e) {
        return {};
    }
}

function saveChecked(state) {
    try {
        localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
    } catch (e) {
        // نادیده گرفتن
    }
}

function renderChecklist() {
    const container = document.getElementById('checklist-container');
    if (!container) return;
    const state = loadChecked();
    let doneCount = 0;

    container.innerHTML = checklistItems.map(item => {
        const isChecked = !!state[item.id];
        if (isChecked) doneCount++;
        return `
            <label class="checklist-item${isChecked ? ' checked' : ''}">
                <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleChecklistItem('${item.id}', this.checked)">
                <div>
                    <div class="checklist-title" style="font-weight:800; font-size:0.88rem;">${item.title}</div>
                    <div style="font-size:0.78rem; color:var(--text-secondary);">${item.desc}</div>
                </div>
            </label>
        `;
    }).join('');

    const pct = Math.round((doneCount / checklistItems.length) * 100);
    const fill = document.getElementById('checklist-progress-fill');
    const text = document.getElementById('checklist-progress-text');
    if (fill) fill.style.width = `${pct}%`;
    if (text) text.textContent = `${doneCount} از ${checklistItems.length} مورد بررسی شد (${pct}٪)`;
}

window.toggleChecklistItem = function (id, checked) {
    const state = loadChecked();
    state[id] = checked;
    saveChecked(state);
    renderChecklist();
};

window.resetChecklist = function () {
    saveChecked({});
    renderChecklist();
};

window.runFinalAdvisor = function () {
    const usage = document.getElementById('wiz-usage').value;
    const budget = document.getElementById('wiz-budget').value;
    const port = document.getElementById('wiz-portability').value;
    const screen = document.getElementById('wiz-screen').value;
    const out = document.getElementById('wiz-output');
    if (!out) return;

    let cpu = '', ram = '', storage = '', gpu = '', display = '', models = '', note = '';

    if (usage === 'daily') {
        cpu = budget === 'eco' ? 'Intel Core i3-1215U / 1315U یا Ryzen 3 7320U' : 'Intel Core i5-1235U / 1335U یا Core Ultra 5 125U';
        ram = budget === 'eco' ? '8GB DDR4 (ترجیحاً قابل ارتقا به 16GB)' : '16GB DDR4 یا DDR5';
        storage = '512GB SSD NVMe PCIe Gen4';
        gpu = 'گرافیک آنبرد (Intel Iris Xe / AMD Radeon) — کاملاً کافی و کم‌مصرف';
        models = 'Lenovo IdeaPad Slim 3/5 • ASUS VivoBook 15 • HP Pavilion 15 • NEC LAVIE';
        note = 'از خرید پردازنده‌های سری H که باتری را زود تمام می‌کنند و لپ‌تاپ را سنگین می‌کنند پرهیز کنید. اگر نسل ۱۰ استوک می‌خرید، G7 را به G1 ترجیح دهید.';
    } else if (usage === 'office_dev') {
        cpu = budget === 'pro' ? 'Intel Core Ultra 7 155H / 258V یا Apple M3 / M4' : 'Intel Core i5-1340P / i7-1355U یا AMD Ryzen 7 7730U / 7840U';
        ram = budget === 'pro' ? '16GB یا 32GB LPDDR5X / DDR5' : '16GB DDR5 / DDR4';
        storage = '512GB یا 1TB SSD NVMe پرسرعت';
        gpu = 'گرافیک آنبرد قوی (Intel Arc / AMD Radeon 780M / Apple M-Series)';
        models = 'Lenovo ThinkPad T14 / E14 • HP EliteBook 840 • Dell Latitude • Apple MacBook Air 15"';
        note = 'برای برنامه‌نویسی و تایپ طولانی، کیفیت کیبورد و داشتن حداقل ۱۶ گیگابایت رم از کارت گرافیک مجزا بسیار مهم‌تر است.';
    } else if (usage === 'creative') {
        cpu = port === 'portable' ? 'Intel Core Ultra 7 155H یا Apple M3 Pro / M4 Pro' : 'Intel Core i7-13700H / 14700H یا AMD Ryzen 7 8845HS';
        ram = budget === 'pro' ? '32GB DDR5 / Unified Memory' : '16GB (ترجیحاً 32GB برای تدوین 4K)';
        storage = '1TB SSD NVMe PCIe Gen4';
        gpu = port === 'portable' ? 'Apple M3/M4 Pro یا NVIDIA RTX 4050/4060 (نسخه باریک)' : 'NVIDIA GeForce RTX 4060 (8GB VRAM) یا RTX 4070';
        models = 'Apple MacBook Pro 14"/16" • ASUS ProArt P16 / VivoBook Pro • Lenovo Yoga Pro 9i';
        note = 'برای تدوین ویدیو و طراحی، پوشش رنگی ۱۰۰٪ sRGB یا پنل OLED کالیبره ضروری است.';
    } else if (usage === 'gaming') {
        cpu = budget === 'eco' ? 'Intel Core i5-12450H / 13420H یا Ryzen 5 7535HS' : 'Intel Core i7-13700H / 14700HX یا AMD Ryzen 7 7840HS / 8845HS';
        ram = budget === 'eco' ? '16GB DDR5' : '16GB یا 32GB DDR5 دوکاناله';
        storage = '1TB SSD NVMe PCIe Gen4';
        gpu = budget === 'eco' ? 'NVIDIA RTX 3050 (6GB) یا RTX 4050' : (budget === 'pro' ? 'NVIDIA RTX 4070 / 4080 / 5070 (بالای 115W)' : 'NVIDIA RTX 4060 (8GB VRAM - بالای 100W)');
        models = 'Lenovo LOQ / Legion 5 Pro • ASUS TUF Gaming A15 / ROG Strix • HP Victus / Omen';
        note = 'حتماً به توان مصرفی گرافیک (TGP بالای ۱۰۰ وات) و وجود MUX Switch برای گرفتن حداکثر فریم توجه کنید.';
    } else {
        cpu = budget === 'pro' ? 'Intel Core i7-14700HX یا Xeon / Ultra 7 (سری مهندسی)' : 'Intel Core i7-13700H / i5-13500H با استاندارد مقاومت بالا';
        ram = '16GB یا 32GB DDR5';
        storage = '1TB SSD NVMe PCIe Gen4 ضدشوک';
        gpu = budget === 'eco' ? 'NVIDIA RTX 3050 / RTX A1000' : 'NVIDIA RTX 4060 / RTX 2000 Ada (ورک‌استیشن)';
        models = 'Dell Precision • HP ZBook • Lenovo ThinkPad P • Panasonic Toughbook FZ-55';
        note = 'در نرم‌افزارهای مهندسی و محیط‌های صنعتی، پایداری درایورها، پورت‌های کامل (LAN) و خنک‌کنندگی اولویت اول هستند.';
    }

    if (screen === 'touch_pen') {
        display = 'صفحه نمایش لمسی (Touchscreen) ۳۶۰ درجه با پشتیبانی از قلم فعال (Stylus)';
    } else if (screen === 'oled_vivid') {
        display = 'پنل OLED یا Mini-LED با وضوح بالا (2.8K / 3K) و پوشش رنگی ۱۰۰٪ DCI-P3';
    } else {
        display = usage === 'gaming' ? 'پنل IPS مات با نرخ نوسازی 144Hz یا 165Hz' : 'پنل IPS مات ضد بازتاب نور (Anti-Glare) با وضوح Full HD+';
    }

    if (port === 'portable' && usage !== 'gaming') {
        note += ' • برای حمل آسان، وزن زیر ۱.۵ کیلوگرم (مثل سری ZenBook، LG Gram یا Fujitsu UH) را انتخاب کنید.';
    }

    out.innerHTML = `
        <div style="font-weight:900; font-size:1rem; color:#38bdf8; margin-bottom:12px;">🧩 ترکیب سخت‌افزاری نمونه برای این نوع کار:</div>
        <div class="grid-2" style="font-size:0.83rem; margin-bottom:12px;">
            <div style="background:rgba(255,255,255,0.06); padding:10px 12px; border-radius:10px;">
                <span style="color:#94a3b8; display:block; font-size:0.75rem;">🧠 پردازنده (CPU):</span>
                <strong style="color:#fff;">${cpu}</strong>
            </div>
            <div style="background:rgba(255,255,255,0.06); padding:10px 12px; border-radius:10px;">
                <span style="color:#94a3b8; display:block; font-size:0.75rem;">🪑 حافظه رم (RAM):</span>
                <strong style="color:#fff;">${ram}</strong>
            </div>
            <div style="background:rgba(255,255,255,0.06); padding:10px 12px; border-radius:10px;">
                <span style="color:#94a3b8; display:block; font-size:0.75rem;">🗄️ حافظه داخلی (SSD):</span>
                <strong style="color:#fff;">${storage}</strong>
            </div>
            <div style="background:rgba(255,255,255,0.06); padding:10px 12px; border-radius:10px;">
                <span style="color:#94a3b8; display:block; font-size:0.75rem;">🎨 کارت گرافیک (GPU):</span>
                <strong style="color:#34d399;">${gpu}</strong>
            </div>
            <div style="background:rgba(255,255,255,0.06); padding:10px 12px; border-radius:10px; grid-column:1/-1;">
                <span style="color:#94a3b8; display:block; font-size:0.75rem;">🖥️ صفحه نمایش پیشنهادی:</span>
                <strong style="color:#fff;">${display}</strong>
            </div>
        </div>
        <div style="background:rgba(16, 185, 129, 0.16); border:1px solid rgba(52, 211, 153, 0.35); padding:12px; border-radius:12px; font-size:0.82rem;">
            <div style="margin-bottom:4px;">🏷️ <strong>نمونه سری‌های شناخته‌شده در این رده:</strong> <span class="mono ltr" style="color:#6ee7b7;">${models}</span></div>
            <div>💡 <strong>دلیل فنی (برای یادگیری):</strong> <span style="color:#e2e8f0;">${note}</span></div>
        </div>
    `;
};

window.addEventListener('DOMContentLoaded', () => {
    window.runFinalAdvisor();
    renderChecklist();
});
