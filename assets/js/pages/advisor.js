/* منطق صفحه ۶: دستیار هوشمند خرید + چک‌لیست تعاملی تست لپ‌تاپ نو و استوک */

const CHECKLIST_KEY = 'laptop_hw_guide_checklist_v1';

const checklistItems = [
    { id: 'c1', title: 'تست صفحه نمایش و پیکسل سوخته / هاله نوری', desc: 'در تصاویر تمام مشکی، سفید، قرمز، سبز و آبی به دنبال لکه نوری (Backlight Bleed)، هاله سفید یا پیکسل خاموش بگردید.' },
    { id: 'c2', title: 'بررسی سلامت و درصد باتری (Battery Report)', desc: 'در ویندوز با دستور powercfg /batteryreport ظرفیت واقعی فعلی را با ظرفیت کارخانه مقایسه کنید (در دستگاه استوک بالای ۷۰٪–۷۵٪ قابل قبول است).' },
    { id: 'c3', title: 'بررسی دقیق مشخصات واقعی در ویندوز', desc: 'در Task Manager و dxdiag مدل دقیق پردازنده (مثل نسل ۶/۸ یا G1/G7)، حجم رم، SSD و گرافیک را بخوانید و تمرین کنید.' },
    { id: 'c4', title: 'تست سلامت SSD / هارد (CrystalDiskInfo)', desc: 'درصد سلامت (Health Status) و ساعت کارکرد را ببینید (در استوک سالم معمولاً بالای ۸۰٪ است و نباید خطای قرمز یا Bad Sector داشته باشد).' },
    { id: 'c5', title: 'بررسی دمای سیستم، صدای فن و بازنشدن غیرعادی', desc: 'با چند دقیقه کار نیمه‌سنگین مطمئن شوید فن صدای غیرعادی ندارد؛ پیچ‌های زیر دستگاه و بدنه را هم از نظر تعمیر یا شکستگی لولا ببینید.' },
    { id: 'c6', title: 'تست تمام کلیدهای کیبورد، تاچ‌پد و قفل BIOS', desc: 'کلیدهای کیبورد و تاچ‌پد را امتحان کنید و مطمئن شوید صفحه BIOS رمز ناشناس (Password / Computrace فعال) نداشته باشد.' },
    { id: 'c7', title: 'تست تمام پورت‌ها و شارژر اصلی', desc: 'فلش، هندزفری، HDMI و شارژر را تست کنید؛ ببینید آداپتور ولتاژ/وات مناسب دستگاه را دارد و پورت شارژ لق نیست.' },
    { id: 'c8', title: 'بررسی وای‌فای، وب‌کم، میکروفون و اسپیکر', desc: 'وب‌کم، میکروفون، صدای هر دو اسپیکر، بلوتوث و اتصال وای‌فای را کامل امتحان کنید.' }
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
        cpu = budget === 'eco' ? 'Intel Core i5 نسل ۶ تا ۸ (مثل 6300U / 8250U) یا Celeron/N100' : 'Intel Core i5-1235U / 1335U یا Ryzen 5 5500U / 7530U';
        ram = budget === 'eco' ? '8GB DDR4 (یا حداقل DDR3 با ارتقا)' : '8GB یا 16GB DDR4 / DDR5';
        storage = budget === 'eco' ? '256GB SATA یا NVMe SSD' : '512GB SSD NVMe';
        gpu = 'گرافیک آنبرد (Intel HD 520/620 / Iris Xe / Radeon) — کاملاً کافی و کم‌مصرف';
        models = 'HP EliteBook 840 G3/G5 • Lenovo ThinkPad T470/T480 • Dell Latitude 5490 • IdeaPad Slim 3';
        note = 'در کارهای روزمره داشتن SSD مهم‌تر از i7 قدیمی است! اگر بین استوک نسل ۶/۷ و نسل ۸ حق انتخاب دارید، نسل ۸ چهار هسته‌ای است و برای آینده روان‌تر می‌ماند.';
    } else if (usage === 'office_dev') {
        cpu = budget === 'eco' ? 'Intel Core i5/i7 نسل ۸ تا ۱۰ (مثل 8350U / 10310U) یا Ryzen 5 3500U/4500U' : (budget === 'pro' ? 'Intel Core Ultra 7 155H / 258V یا Apple M3 / M4' : 'Intel Core i5-1340P / i7-1255U یا AMD Ryzen 7 5825U / 7730U');
        ram = budget === 'pro' ? '16GB یا 32GB LPDDR5X / DDR5' : (budget === 'eco' ? '8GB یا 16GB DDR4' : '16GB DDR4 / DDR5');
        storage = budget === 'eco' ? '256GB یا 512GB SSD' : '512GB یا 1TB SSD NVMe';
        gpu = 'گرافیک آنبرد (Intel UHD/Iris Xe / AMD Radeon / Apple M-Series)';
        models = 'ThinkPad T480 / T490 / T14 • HP EliteBook 840 G5–G8 • Dell Latitude 5410/7490 • MacBook Air';
        note = 'برای برنامه‌نویسی و کار اداری طولانی، کیبورد راحت، صفحه نمایش Full HD مات و داشتن ۱۶ گیگابایت رم (یا حداقل ۸GB قابل ارتقا) از گرافیک مجزا مهم‌تر است.';
    } else if (usage === 'creative') {
        cpu = budget === 'eco' ? 'Intel Core i7 نسل ۶ تا ۸ سری HQ/H یا Ryzen 5 5600H' : (port === 'portable' ? 'Intel Core Ultra 7 155H یا Apple M3 Pro / M4 Pro' : 'Intel Core i7-13700H / 14700H یا AMD Ryzen 7 8845HS');
        ram = budget === 'pro' ? '32GB DDR5 / Unified Memory' : '16GB (برای تدوین 4K بهتر است 32GB باشد)';
        storage = budget === 'eco' ? '512GB SSD (و در کیس HDD کمکی)' : '1TB SSD NVMe';
        gpu = budget === 'eco' ? 'NVIDIA GTX 1050/1650 یا Quadro M1000M/P1000 (4GB)' : (port === 'portable' ? 'Apple M3/M4 Pro یا NVIDIA RTX 4050/4060 (نسخه باریک)' : 'NVIDIA GeForce RTX 4060 (8GB VRAM) یا RTX 4070');
        models = 'HP ZBook 15 G4/G5 • Dell Precision 5530 • MacBook Pro • ASUS ProArt / VivoBook Pro';
        note = 'برای فتوشاپ و تدوین Full HD حتی سیستم‌های استوک سری ZBook/Precision هم کار را راه می‌اندازند، اما پنل IPS با رنگ درست بسیار مهم است.';
    } else if (usage === 'gaming') {
        cpu = budget === 'eco' ? 'Intel Core i5 نسل ۴/۶/۸ کیس یا i5-11400H/12450H لپ‌تاپ' : 'Intel Core i7-13700H / 14700HX یا AMD Ryzen 7 7840HS / 8845HS';
        ram = budget === 'eco' ? '16GB DDR3/DDR4 (یا حداقل 8GB برای شروع)' : '16GB یا 32GB DDR5 دوکاناله';
        storage = budget === 'eco' ? '256GB SSD + 500GB/1TB HDD' : '1TB SSD NVMe PCIe Gen4';
        gpu = budget === 'eco' ? 'AMD RX 580 (کیس استوک) یا NVIDIA GTX 1650 / RTX 3050' : (budget === 'pro' ? 'NVIDIA RTX 4070 / 4080 / 5070 (بالای 115W)' : 'NVIDIA RTX 4060 (8GB VRAM - بالای 100W)');
        models = 'کیس استوک i5 + RX 580 / GTX 1650 • Lenovo LOQ / Legion • ASUS TUF / ROG • HP Victus';
        note = 'در کیس‌های اقتصادی استوک (مثل RX 580)، داشتن پاور استاندارد و تست دما مهم است؛ در لپ‌تاپ‌های گیمینگ جدید به توان وات گرافیک (TGP) دقت کنید.';
    } else {
        cpu = budget === 'eco' ? 'Intel Core i7 نسل ۶ تا ۹ سری HQ/H یا Xeon E3/E5' : (budget === 'pro' ? 'Intel Core i7-14700HX یا Xeon / Ultra 7' : 'Intel Core i7-13700H / i5-13500H');
        ram = budget === 'eco' ? '16GB DDR4' : '16GB یا 32GB DDR5';
        storage = budget === 'eco' ? '512GB SSD NVMe/SATA' : '1TB SSD NVMe ضدشوک';
        gpu = budget === 'eco' ? 'NVIDIA Quadro M2000M / P1000 / P2000 یا RTX 3050' : 'NVIDIA RTX 4060 / RTX 2000 Ada (ورک‌استیشن)';
        models = 'Dell Precision 5530/7510 • HP ZBook 15 G4/G5 • Lenovo ThinkPad P • Panasonic Toughbook';
        note = 'لپ‌تاپ‌های ورک‌استیشن استوک (Precision و ZBook) با گرافیک Quadro به‌خاطر پایداری درایور و بدنه محکم در پروژه‌های مهندسی ایران بسیار رایج هستند.';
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
