/* منطق صفحه ۱: اصول سخت‌افزار، فیلتر پسوندهای CPU و رمزگشای هوشمند */

let suffixFilter = 'all';

function renderSuffixCards() {
    const grid = document.getElementById('cpu-suffix-grid');
    if (!grid) return;
    const list = window.cpuSuffixesData.filter(item => {
        if (suffixFilter === 'all') return true;
        if (suffixFilter === 'Intel' || suffixFilter === 'AMD') return item.vendor === suffixFilter;
        return item.group === suffixFilter;
    });

    grid.innerHTML = list.map(item => `
        <div class="inner-box" style="display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
            <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px; flex-wrap:wrap;">
                    <span class="badge ${item.badgeCls} mono ltr" style="font-size:0.84rem;">${item.code}</span>
                    <span style="font-size:0.74rem; color:var(--text-muted);">${item.vendor} • ${item.subtitle}</span>
                </div>
                <h4 style="font-size:0.95rem;">${item.title}</h4>
                <p style="font-size:0.8rem; color:var(--text-secondary);">${item.desc}</p>
            </div>
            <div style="padding-top:6px; border-top:1px dashed var(--border-color); font-size:0.76rem; color:var(--text-muted);">
                مثال: <span class="badge badge-slate mono ltr">${item.example}</span>
            </div>
        </div>
    `).join('');
}

window.setSuffixFilter = function (filter) {
    suffixFilter = filter;
    document.querySelectorAll('[data-sfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.sfilter === filter);
    });
    renderSuffixCards();
};

function escapeHtml(str) {
    return str.replace(/[&<>"']/g, ch => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[ch]));
}

window.decodeCPUText = function (val) {
    const inputEl = document.getElementById('cpu-decoder-input');
    if (inputEl && inputEl.value !== val) inputEl.value = val;
    const out = document.getElementById('cpu-decoder-output');
    if (!out) return;

    const trimmed = val.trim();
    if (!trimmed) {
        out.innerHTML = '<div style="font-size:0.82rem; color:#94a3b8;">نام پردازنده را وارد کنید یا روی یکی از نمونه‌های بالا کلیک کنید (مثلاً: <span class="mono ltr">i5-1035G1</span> یا <span class="mono ltr">Ryzen 5 7520U</span>).</div>';
        return;
    }

    const presetKey = Object.keys(window.cpuPresets).find(k => k.toLowerCase() === trimmed.toLowerCase());
    if (presetKey) {
        const d = window.cpuPresets[presetKey];
        out.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding-bottom:10px; margin-bottom:10px; border-bottom:1px solid rgba(255,255,255,0.12);">
                <strong class="mono ltr" style="font-size:1.05rem; color:#38bdf8;">${escapeHtml(presetKey)}</strong>
                <span class="badge badge-blue">${d.brand}</span>
            </div>
            <div class="grid-3" style="font-size:0.82rem; margin-bottom:10px;">
                <div><span style="color:#94a3b8; display:block;">رده قدرت:</span><strong>${d.tier}</strong></div>
                <div><span style="color:#94a3b8; display:block;">نسل و معماری:</span><strong>${d.gen}</strong></div>
                <div><span style="color:#94a3b8; display:block;">معنی پسوند:</span><strong style="color:#fbbf24;">${d.suffix}</strong></div>
            </div>
            <div style="font-size:0.82rem; color:#a7f3d0;">💡 <strong>نتیجه کاربردی:</strong> ${d.verdict}</div>
        `;
        return;
    }

    const q = trimmed.toLowerCase();
    let brand = 'Intel Core';
    if (q.includes('threadripper')) brand = 'AMD Ryzen Threadripper';
    else if (q.includes('athlon')) brand = 'AMD Athlon (اقتصادی)';
    else if (q.includes('ryzen')) brand = 'AMD Ryzen';
    else if (q.includes('snapdragon')) brand = 'Qualcomm Snapdragon (ARM)';
    else if (/\bapple\b|\bm[1-4]\b/i.test(q) && !q.includes('m3-')) brand = 'Apple Silicon (ARM)';
    else if (q.includes('celeron')) brand = 'Intel Celeron (اقتصادی پایه)';
    else if (q.includes('pentium')) brand = 'Intel Pentium (اقتصادی)';
    else if (q.includes('atom')) brand = 'Intel Atom (فوق‌کم‌مصرف قدیمی)';
    else if (q.includes('xeon')) brand = 'Intel Xeon (سرور و ایستگاه کاری)';
    else if (/core\s*m[357]?/i.test(q)) brand = 'Intel Core M (بدون فن)';
    else if (q.includes('ultra')) brand = 'Intel Core Ultra';
    else if (/\bn(100|150|200|305|95|97)\b/i.test(q)) brand = 'Intel N-Series (اقتصادی)';

    let suffixInfo = 'بدون پسوند خاص (معمولاً پردازنده استاندارد دسکتاپ یا تراشه کم‌مصرف پایه)';
    if (/g1\b/i.test(q)) suffixInfo = 'G1: گرافیک مجتمع پایه Intel UHD (۳۲ واحد اجرایی) — فقط نسل ۱۰ Ice Lake؛ مناسب کار روزمره و اداری، نه بازی.';
    else if (/g4\b/i.test(q)) suffixInfo = 'G4: گرافیک مجتمع متوسط Intel Iris Plus (۴۸ واحد اجرایی) — یک پله قوی‌تر از G1.';
    else if (/g7\b/i.test(q)) suffixInfo = 'G7: قوی‌ترین گرافیک مجتمع نسل ۱۰ (Iris Plus) و نسل ۱۱ (Iris Xe) — بسیار بهتر از G1/G4 برای طراحی و ادیت سبک.';
    else if (/x3d\b/i.test(q)) suffixInfo = 'X3D: دارای کش سه‌بعدی (3D V-Cache) — بهترین پردازنده دسکتاپ برای گیمینگ.';
    else if (/hx\b/i.test(q)) suffixInfo = 'HX: بالاترین سطح قدرت در لپ‌تاپ‌های گیمینگ و ورک‌استیشن (معمولاً قابل اورکلاک).';
    else if (/hk\b/i.test(q)) suffixInfo = 'HK: نسخه پرقدرت و ضریب‌باز لپ‌تاپ‌های قدیمی‌تر اینتل.';
    else if (/hq\b/i.test(q)) suffixInfo = 'HQ: پردازنده چهارهسته‌ای پرقدرت لحیم‌شده در لپ‌تاپ‌های نسل ۴ تا ۷ اینتل.';
    else if (/mq\b/i.test(q)) suffixInfo = 'MQ: پردازنده چهارهسته‌ای قابل تعویض روی سوکت در لپ‌تاپ‌های قدیمی.';
    else if (/hs\b/i.test(q)) suffixInfo = 'HS: پرقدرت اما بهینه‌تر از H برای لپ‌تاپ‌های نیمه‌باریک AMD.';
    else if (/h\b/i.test(q)) suffixInfo = 'H: پرقدرت و مسابقه‌ای (مناسب بازی، تدوین و رندرینگ).';
    else if (/p\b/i.test(q)) suffixInfo = 'P: متعادل بین قدرت بالا و بدنه باریک (۲۸ وات).';
    else if (/v\b/i.test(q) && q.includes('ultra')) suffixInfo = 'V: سری فوق‌بهینه Lunar Lake با رم لحیم‌شده روی خود تراشه (۱۶ یا ۳۲ گیگابایت) و شارژدهی طولانی.';
    else if (/y\b/i.test(q)) suffixInfo = 'Y: بسیار کم‌مصرف (۵ تا ۷ وات) برای اولترابوک‌ها و تبلت‌های بدون فن.';
    else if (/u\b/i.test(q)) suffixInfo = 'U: کم‌مصرف با شارژدهی طولانی باتری (مناسب دانشجویی و اداری).';
    else if (/kf\b/i.test(q)) suffixInfo = 'KF: دسکتاپ ضریب باز (اورکلاک) + فاقد گرافیک داخلی (نیازمند کارت گرافیک مجزا).';
    else if (/k\b/i.test(q)) suffixInfo = 'K: دسکتاپ ضریب باز (قابلیت اورکلاک و فرکانس بالا).';
    else if (/ge?\b/i.test(q) && brand === 'AMD Ryzen') suffixInfo = 'G / GE: پردازنده APU با گرافیک داخلی قوی Radeon (مناسب بدون کارت گرافیک مجزا).';
    else if (/xt\b/i.test(q) && brand === 'AMD Ryzen') suffixInfo = 'XT: نسخه بهبودیافته با فرکانس کمی بالاتر از مدل X.';
    else if (/x\b/i.test(q) && brand === 'AMD Ryzen') suffixInfo = 'X: نسخه پرسرعت دسکتاپ AMD با فرکانس بوست بالاتر.';
    else if (/f\b/i.test(q)) suffixInfo = 'F: بدون گرافیک داخلی (نیازمند کارت گرافیک مجزا).';
    else if (/t\b/i.test(q)) suffixInfo = 'T: دسکتاپ کم‌مصرف (۳۵ وات، مناسب مینی‌کیس‌ها و سیستم‌های اداری).';
    else if (/m\b/i.test(q) && !q.includes('apple')) suffixInfo = 'M: پردازنده لپ‌تاپ نسل قدیمی اینتل (نسل ۱ تا ۴).';
    else if (/s\b/i.test(q) && q.includes('ultra')) suffixInfo = 'S: نسخه دسکتاپ سری جدید Intel Core Ultra.';

    let genText = 'نسل از روی اولین رقم‌های شماره مدل تشخیص داده می‌شود.';
    let extraNote = '';

    const iceLake = q.match(/\b(10)\d{2}g[147]\b/i);
    const tigerLake = q.match(/\b(11)\d{2}g[47]\b/i);
    const m10_14 = q.match(/\b(1[0-4])\d{3}/);
    const m2_9 = q.match(/\b([2-9])\d{3}/);
    const amdAi = q.match(/ai\s*\d*\s*(hx\s*)?([34]\d{2})/i);
    const appleM = q.match(/\bm([1-4])\b/i);

    if (brand === 'Apple Silicon (ARM)' && appleM) {
        genText = `نسل ${appleM[1]} از تراشه‌های Apple Silicon`;
        extraNote = 'تمام مدل‌های سری M اپل رم و گرافیک یکپارچه (Unified Memory) دارند و غیرقابل ارتقا هستند.';
    } else if (brand === 'Qualcomm Snapdragon (ARM)') {
        genText = 'خانواده جدید Snapdragon X (معماری ARM64 برای ویندوز)';
        extraNote = 'شارژدهی عالی و NPU قوی؛ پیش از خرید از سازگاری نرم‌افزارهای تخصصی خود با ARM مطمئن شوید.';
    } else if (brand === 'Intel N-Series (اقتصادی)') {
        genText = 'سری اقتصادی Alder Lake-N / Twin Lake (۲۰۲۳ تا ۲۰۲۵)';
        extraNote = 'فقط برای کارهای سبک روزمره و اداری ساده مناسب است.';
    } else if (q.includes('ultra')) {
        const u = q.match(/\b([123])\d{2}/);
        if (u) genText = `سری ${u[1]} از خانواده جدید Intel Core Ultra`;
    } else if (amdAi) {
        genText = `سری Ryzen AI ${amdAi[2][0]}00 (معماری مدرن Zen 5)`;
    } else if (brand === 'AMD Ryzen' && m2_9) {
        const firstDigit = m2_9[1];
        const thirdDigit = m2_9[0][2];
        genText = `سری ${firstDigit}000 پردازنده‌های AMD Ryzen`;
        if (firstDigit === '7' || firstDigit === '8') {
            const zenMap = { '1': 'Zen 1', '2': 'Zen 2 (قدیمی!)', '3': 'Zen 3 / 3+', '4': 'Zen 4 (مدرن)', '5': 'Zen 5' };
            if (zenMap[thirdDigit]) {
                extraNote = `راز رقم سوم (${thirdDigit}): معماری هسته این مدل «${zenMap[thirdDigit]}» است.`;
            }
        }
    } else if (iceLake) {
        genText = 'نسل ۱۰ لپ‌تاپ Intel Core (معماری Ice Lake — سری G1/G4/G7)';
    } else if (tigerLake) {
        genText = 'نسل ۱۱ لپ‌تاپ Intel Core (معماری Tiger Lake — سری G4/G7 با گرافیک Iris Xe)';
    } else if (m10_14) {
        genText = `نسل ${m10_14[1]} پردازنده‌های Intel Core`;
    } else if (m2_9) {
        genText = `نسل ${m2_9[1]} پردازنده‌های Intel Core`;
    }

    out.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <strong class="mono ltr" style="color:#38bdf8;">${escapeHtml(trimmed)}</strong>
            <span class="badge badge-green">${brand}</span>
        </div>
        <div class="grid-2" style="font-size:0.82rem;">
            <div><span style="color:#94a3b8; display:block;">نسل تشخیص داده‌شده:</span><strong>${genText}</strong></div>
            <div><span style="color:#94a3b8; display:block;">تحلیل پسوند انتهایی:</span><strong style="color:#fbbf24;">${suffixInfo}</strong></div>
        </div>
        ${extraNote ? `<div style="margin-top:8px; font-size:0.8rem; color:#fde68a;">⚠️ ${extraNote}</div>` : ''}
    `;
};

window.addEventListener('DOMContentLoaded', () => {
    renderSuffixCards();
    decodeCPUText('Core i5-1035G1');
});
