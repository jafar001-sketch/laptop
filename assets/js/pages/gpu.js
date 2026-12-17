/* منطق صفحه ۵: رمزگشای هوشمند و جدول رده‌بندی کارت گرافیک (GPU) */

const gpuTableFilter = { brand: 'all', search: '' };

function escapeHtml(str) {
    return str.replace(/[&<>"']/g, ch => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[ch]));
}

window.setGPUPreset = function (name) {
    const input = document.getElementById('gpu-decoder-input');
    if (input) input.value = name;
    window.decodeGPU(name);
};

window.decodeGPU = function (val) {
    const out = document.getElementById('gpu-decoder-output');
    if (!out) return;
    const trimmed = val.trim();
    if (!trimmed) {
        out.innerHTML = '<div style="font-size:0.82rem; color:#94a3b8;">نام مدل گرافیک را وارد کنید یا روی یکی از دکمه‌های بالا بزنید.</div>';
        return;
    }

    const foundKey = Object.keys(window.gpuPresetsData).find(
        k => k.toLowerCase().includes(trimmed.toLowerCase()) || trimmed.toLowerCase().includes(k.toLowerCase())
    );
    if (foundKey) {
        const d = window.gpuPresetsData[foundKey];
        out.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding-bottom:8px; margin-bottom:8px; border-bottom:1px solid rgba(255,255,255,0.12);">
                <strong class="mono ltr" style="font-size:1.05rem; color:#34d399;">${escapeHtml(foundKey)}</strong>
                <span class="badge badge-green">${d.brand}</span>
            </div>
            <div class="grid-3" style="font-size:0.82rem; margin-bottom:8px;">
                <div><span style="color:#94a3b8; display:block;">نوع معماری:</span><strong>${d.type}</strong></div>
                <div><span style="color:#94a3b8; display:block;">حافظه گرافیکی:</span><strong class="mono ltr" style="color:#38bdf8;">${d.vram}</strong></div>
                <div><span style="color:#94a3b8; display:block;">محدوده توان (TGP):</span><strong style="color:#fbbf24;">${d.tgp}</strong></div>
            </div>
            <div style="font-size:0.82rem; color:#e2e8f0;">🎯 <strong>کاربرد:</strong> ${d.usage}</div>
        `;
        return;
    }

    const q = trimmed.toLowerCase();
    let note = 'سری GTX: نسل قدیمی بدون DLSS • سری RTX: مدرن با هوش مصنوعی • پسوند Ti/SUPER: نسخه تقویت‌شده • پسوند MX: مجزای سبک و کم‌مصرف • سری Ada/Pro: تخصصی مهندسی.';
    if (q.includes('rtx 50')) note = 'نسل جدید NVIDIA Blackwell با حافظه فوق‌سریع GDDR7 و Multi Frame Generation.';
    else if (q.includes('rtx 40')) note = 'نسل محبوب Ada Lovelace با پشتیبانی از DLSS 3 و مصرف بهینه انرژی.';
    else if (q.includes('rtx 30')) note = 'نسل Ampere؛ همچنان عالی برای گیمینگ اقتصادی و تدوین (دقت کنید RTX 3050 نسخه 6GB بهتر از 4GB است).';
    else if (q.includes('gtx 16') || q.includes('gtx 10')) note = 'نسل اقتصادی/محبوب GTX انویدیا؛ بدون DLSS و Ray Tracing اما هنوز بسیار رایج در لپ‌تاپ‌ها و کیس‌های اقتصادی برای بازی‌های سبک و متوسط و تدوین Full HD.';
    else if (q.includes('gt ') || q.includes('gt7') || q.includes('gt10')) note = 'کارت گرافیک پایه دسکتاپ برای تصویر گرفتن و کار اداری/فیلم؛ مناسب بازی‌های جدید نیست.';
    else if (q.includes('gtx')) note = 'نسل قدیمی‌تر انویدیا بدون رهگیری پرتو (Ray Tracing) و بدون DLSS.';
    else if (q.includes('rx 570') || q.includes('rx 580')) note = 'کارت گرافیک استوک بسیار پرطرفدار در کیس‌های اقتصادی ایران؛ قدرت خوب برای 1080p اما نیازمند پاور واقعی (۴۵۰-۵۰۰W) و تست سلامت دمایی است.';
    else if (q.includes('mx')) note = 'گرافیک مجزای کم‌مصرف برای لپ‌تاپ‌های باریک اداری؛ قوی‌تر از آنبردهای قدیمی اما ضعیف‌تر از سری بازی GTX/RTX.';
    else if (q.includes('intel hd')) note = 'گرافیک آنبرد قدیمی اینتل (نسل ۳ تا ۸)؛ مناسب کارهای روزمره، آفیس، فیلم و مرور وب.';
    else if (q.includes('uhd') || q.includes('g1')) note = 'گرافیک مجتمع پایه اینتل (از جمله سری G1 در نسل ۱۰)؛ مناسب وب‌گردی، فیلم و آفیس.';
    else if (q.includes('iris') || q.includes('g7')) note = 'گرافیک مجتمع خوب اینتل (Iris Plus / Iris Xe)؛ مناسب طراحی سبک و کار روزمره روان.';
    else if (q.includes('arc')) note = 'نسل جدید گرافیک‌های اینتل با جهش بزرگ در تدوین ویدیو و بازی‌های متوسط.';
    else if (q.includes('radeon') && /[678][689]0m/i.test(q)) note = 'گرافیک آنبرد مدرن AMD؛ یکی از قوی‌ترین گزینه‌های بدون کارت مجزا در لپ‌تاپ‌های باریک.';
    else if (q.includes('ada') || q.includes('quadro')) note = 'کارت گرافیک ورک‌استیشن تخصصی (بسیار رایج در HP ZBook و Dell Precision استوک) برای نرم‌افزارهای مهندسی (AutoCAD, SolidWorks, Revit).';

    out.innerHTML = `
        <div style="font-size:0.84rem;">
            <strong class="mono ltr" style="color:#34d399;">${escapeHtml(trimmed.toUpperCase())}</strong>
            <p style="color:#cbd5e1; margin-top:4px;">${note}</p>
        </div>
    `;
};

function renderGPUTable() {
    const tbody = document.getElementById('gpu-table-body');
    if (!tbody) return;
    const q = gpuTableFilter.search.toLowerCase().trim();
    const list = window.eighteenGPUs.filter(r => {
        if (gpuTableFilter.brand !== 'all' && r.brand !== gpuTableFilter.brand) return false;
        if (q && !`${r.model} ${r.brand} ${r.type} ${r.vram} ${r.tier}`.toLowerCase().includes(q)) return false;
        return true;
    });

    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="table-empty-cell" style="text-align:center; padding:20px; color:var(--text-muted);">مدلی با این مشخصات پیدا نشد.</td></tr>';
        return;
    }

    tbody.innerHTML = list.map(r => {
        const bCls = r.brand === 'NVIDIA' ? 'badge-green' : (r.brand === 'AMD' ? 'badge-rose' : (r.brand === 'Intel' ? 'badge-blue' : 'badge-purple'));
        return `
            <tr>
                <td><span class="badge ${bCls}">${r.brand}</span> <strong class="mono ltr" style="margin-right:6px;">${r.model}</strong></td>
                <td data-label="نوع معماری">${r.type}</td>
                <td data-label="حافظه (VRAM)" class="mono ltr" style="font-weight:700;">${r.vram}</td>
                <td data-label="محدوده توان (TGP)" class="mono ltr">${r.tgp}</td>
                <td data-label="سطح و کاربرد اصلی">${r.tier}</td>
            </tr>
        `;
    }).join('');
}

window.setGPUBrand = function (b) {
    gpuTableFilter.brand = b;
    document.querySelectorAll('[data-gpubrand]').forEach(btn => btn.classList.toggle('active', btn.dataset.gpubrand === b));
    renderGPUTable();
};

window.filterGPUTable = function () {
    gpuTableFilter.search = document.getElementById('gpu-table-search').value;
    renderGPUTable();
};

window.addEventListener('DOMContentLoaded', () => {
    window.setGPUPreset('NVIDIA RTX 4060');
    renderGPUTable();
});
