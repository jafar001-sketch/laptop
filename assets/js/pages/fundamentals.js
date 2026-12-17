/* منطق صفحه مبانی پایه: تبدیل واحدهای داده (Bit تا TB) و جدول رزولوشن‌ها */

const UNIT_FACTORS_BYTES = {
    bit: 1 / 8,
    B: 1,
    KB: 1024,
    MB: 1024 ** 2,
    GB: 1024 ** 3,
    TB: 1024 ** 4
};

const UNIT_LABELS = {
    bit: 'Bit (بیت)',
    B: 'Byte (بایت)',
    KB: 'KB (کیلوبایت)',
    MB: 'MB (مگابایت)',
    GB: 'GB (گیگابایت)',
    TB: 'TB (ترابایت)'
};

function formatSmartNumber(n) {
    if (!isFinite(n)) return '0';
    if (n === 0) return '0';
    if (n >= 1000) return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
    if (n >= 1) return Number(n.toFixed(4)).toString();
    if (n >= 0.0001) return Number(n.toFixed(6)).toString();
    return n.toExponential(2);
}

window.convertDataUnits = function () {
    const valInput = document.getElementById('unit-value-input');
    const unitSelect = document.getElementById('unit-from-select');
    const outGrid = document.getElementById('unit-results-grid');
    if (!valInput || !unitSelect || !outGrid) return;

    const raw = parseFloat(valInput.value);
    const val = isNaN(raw) || raw < 0 ? 0 : raw;
    const fromUnit = unitSelect.value;
    const bytes = val * UNIT_FACTORS_BYTES[fromUnit];

    outGrid.innerHTML = Object.keys(UNIT_FACTORS_BYTES).map(u => {
        const converted = bytes / UNIT_FACTORS_BYTES[u];
        const isCurrent = u === fromUnit;
        return `
            <div class="dark-card-sub" style="border-color:${isCurrent ? '#38bdf8' : 'rgba(255,255,255,0.12)'};">
                <div style="font-size:0.74rem; color:#94a3b8;">${UNIT_LABELS[u]}</div>
                <strong class="mono ltr" style="font-size:1.05rem; color:${isCurrent ? '#38bdf8' : '#ffffff'};">${formatSmartNumber(converted)}</strong>
            </div>
        `;
    }).join('');
};

window.setUnitPreset = function (value, unit) {
    const valInput = document.getElementById('unit-value-input');
    const unitSelect = document.getElementById('unit-from-select');
    if (valInput) valInput.value = value;
    if (unitSelect) unitSelect.value = unit;
    window.convertDataUnits();
};

const resolutionsData = [
    { name: 'HD (720p)', px: '1280 × 720', ratio: '16:9', sharpness: 'پایه', bar: 22, badge: 'badge-slate', desc: 'وضوح پایه و قدیمی؛ در لپ‌تاپ‌های قدیمی‌تر یا نمایشگرهای کوچک دیده می‌شود و برای کارهای ساده قابل استفاده است، اما متن‌ها کمی درشت‌ترند.' },
    { name: 'WXGA', px: '1366 × 768', ratio: '16:9', sharpness: 'پایه (رایج در استوک)', bar: 28, badge: 'badge-slate', desc: 'بسیار رایج در لپ‌تاپ‌های اقتصادی و استوک (مثل ThinkPad و Latitude قدیمی)؛ برای تایپ، حسابداری و وب‌گردی کار را راه می‌اندازد، هرچند فضای صفحه کمتر از Full HD است.' },
    { name: 'WXGA+', px: '1440 × 900', ratio: '16:10', sharpness: 'متوسط', bar: 34, badge: 'badge-blue', desc: 'کمی بلندتر از WXGA (مناسب‌تر برای مطالعه متن و وب‌گردی در نمایشگرهای قدیمی).' },
    { name: 'HD+ (900p)', px: '1600 × 900', ratio: '16:9', sharpness: 'متوسط (رایج در استوک)', bar: 40, badge: 'badge-blue', desc: 'بین HD و Full HD؛ در بسیاری از لپ‌تاپ‌های استوک اداری (مثل سری ۱۴ و ۱۵ اینچ قدیمی) دیده می‌شود و وضوح قابل قبولی دارد.' },
    { name: 'Full HD (FHD / 1080p)', px: '1920 × 1080', ratio: '16:9', sharpness: 'استاندارد متعادل', bar: 55, badge: 'badge-green', desc: 'بهترین تعادل بین شفافیت تصویر و مصرف باتری؛ در اکثر لپ‌تاپ‌های استوک میان‌رده (نسل ۶ به بعد) و جدید وجود دارد.' },
    { name: 'WUXGA (FHD+)', px: '1920 × 1200', ratio: '16:10', sharpness: 'استاندارد مدرن', bar: 62, badge: 'badge-green', desc: 'نسخه بلندتر Full HD در لپ‌تاپ‌های جدید؛ فضای بیشتری برای کار با ورد، اکسل و مرورگر می‌دهد.' },
    { name: 'QHD / WQHD (2K)', px: '2560 × 1440', ratio: '16:9', sharpness: 'بسیار واضح', bar: 76, badge: 'badge-purple', desc: 'محبوب مانیتورهای گیمینگ و طراحی؛ وضوح عالی برای نمایشگر ۱۵ تا ۲۷ اینچ.' },
    { name: 'WQXGA (QHD+)', px: '2560 × 1600', ratio: '16:10', sharpness: 'بسیار واضح', bar: 82, badge: 'badge-purple', desc: 'بسیار رایج در لپ‌تاپ‌های حرفه‌ای و گیمینگ مدرن؛ ترکیب شفافیت بالا و فضای عمودی عالی.' },
    { name: '2.8K / 3K', px: '2880 × 1800', ratio: '16:10', sharpness: 'فوق‌واضح', bar: 90, badge: 'badge-amber', desc: 'استاندارد محبوب نمایشگرهای OLED در اولترابوک‌ها؛ متون و رنگ‌ها فوق‌العاده شارپ هستند.' },
    { name: '4K / UHD (2160p)', px: '3840 × 2160', ratio: '16:9', sharpness: 'حداکثر جزئیات', bar: 100, badge: 'badge-rose', desc: 'چهار برابر Full HD! عالی برای تدوین سینمایی و طراحی دقیق، اما مصرف باتری بیشتری دارد.' }
];

function renderResolutionsTable() {
    const tbody = document.getElementById('resolutions-table-body');
    if (!tbody) return;
    tbody.innerHTML = resolutionsData.map(r => `
        <tr>
            <td><strong class="mono ltr">${r.name}</strong></td>
            <td data-label="ابعاد پیکسلی" class="mono ltr" style="font-weight:800; color:var(--primary-dark);">${r.px}</td>
            <td data-label="نسبت تصویر"><span class="badge badge-slate mono ltr">${r.ratio}</span></td>
            <td data-label="سطح وضوح" style="min-width:130px; width:100%;">
                <span class="badge ${r.badge}" style="margin-bottom:4px;">${r.sharpness}</span>
                <div class="progress-bar-wrap" style="height:6px; width:100%;">
                    <div class="progress-bar-fill" style="width:${r.bar}%;"></div>
                </div>
            </td>
            <td data-label="توضیح ساده" style="font-size:0.81rem; color:var(--text-secondary);">${r.desc}</td>
        </tr>
    `).join('');
}

window.addEventListener('DOMContentLoaded', () => {
    window.convertDataUnits();
    renderResolutionsTable();
});
