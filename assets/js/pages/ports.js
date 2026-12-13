/* منطق صفحه ۴: شبیه‌ساز لبه لپ‌تاپ، گرید ۱۲ پورت و کد رنگ USB */

const portFilter = { cat: 'all', search: '' };

window.selectSidePort = function (key) {
    const item = window.sidePortDetails[key];
    const box = document.getElementById('side-port-detail');
    if (!item || !box) return;
    box.innerHTML = `<strong style="color:#38bdf8; display:block; margin-bottom:4px;">${item.title}</strong><p style="font-size:0.83rem; color:#e2e8f0;">${item.desc}</p>`;

    // هایلایت کردن درگاه انتخاب‌شده روی تصویر SVG و دکمه‌های لمسی سریع
    document.querySelectorAll('.port-hotspot').forEach(el => {
        el.classList.toggle('active', el.dataset.port === key);
    });
    document.querySelectorAll('[data-pbtn]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.pbtn === key);
    });

    const activeBtn = document.querySelector(`[data-pbtn="${key}"]`);
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
        activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
};

function renderPortsGrid() {
    const grid = document.getElementById('ports-cards-grid');
    if (!grid) return;

    const q = portFilter.search.toLowerCase().trim();
    const filtered = window.twelvePorts.filter(p => {
        if (portFilter.cat !== 'all' && p.cat !== portFilter.cat) return false;
        if (q && !`${p.nameFa} ${p.nameEn} ${p.desc}`.toLowerCase().includes(q)) return false;
        return true;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="inner-box" style="grid-column:1/-1; text-align:center;">پورتی با این نام پیدا نشد.</div>';
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="inner-box" style="display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
            <div>
                <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:10px; padding:6px; margin-bottom:8px;">${p.svg}</div>
                <h4 style="font-size:0.92rem;">${p.nameFa}</h4>
                <span class="badge badge-slate mono ltr" style="margin-bottom:6px;">${p.nameEn}</span>
                <p style="font-size:0.8rem; color:var(--text-secondary);">${p.desc}</p>
            </div>
        </div>
    `).join('');
}

function renderUsbColors() {
    const grid = document.getElementById('usb-color-grid');
    if (!grid || !window.usbColorGuide) return;

    grid.innerHTML = window.usbColorGuide.map(item => `
        <div class="inner-box">
            <div class="usb-swatch" style="background:${item.color};"></div>
            <h4 style="font-size:0.92rem;">${item.name}</h4>
            <span class="badge badge-blue mono ltr" style="margin-bottom:6px;">${item.spec}</span>
            <p style="font-size:0.8rem; color:var(--text-secondary);">${item.desc}</p>
        </div>
    `).join('');
}

window.setPortCat = function (c) {
    portFilter.cat = c;
    document.querySelectorAll('[data-pcat]').forEach(btn => btn.classList.toggle('active', btn.dataset.pcat === c));
    renderPortsGrid();
};

window.filterPorts = function () {
    portFilter.search = document.getElementById('port-search-input').value;
    renderPortsGrid();
};

window.addEventListener('DOMContentLoaded', () => {
    window.selectSidePort('tb');
    renderPortsGrid();
    renderUsbColors();
});
