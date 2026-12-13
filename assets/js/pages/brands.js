/* منطق صفحه ۳: دایرةالمعارف ۲۲ برند لپ‌تاپ */

const brandFilter = { country: 'all', cat: 'all', search: '', view: 'cards' };

function renderBrands() {
    const container = document.getElementById('brands-container');
    if (!container) return;

    const q = brandFilter.search.toLowerCase().trim();
    const filtered = window.allBrandsData
        .filter(b => brandFilter.country === 'all' || b.country === brandFilter.country)
        .map(b => {
            const brandMatch = q && `${b.nameEn} ${b.nameFa} ${b.countryFa} ${b.desc}`.toLowerCase().includes(q);
            const sList = b.series.filter(s => {
                if (brandFilter.cat !== 'all' && s.cat !== brandFilter.cat) return false;
                if (q && !brandMatch) {
                    return `${s.name} ${s.models} ${s.desc}`.toLowerCase().includes(q);
                }
                return true;
            });
            return { ...b, series: sList };
        })
        .filter(b => b.series.length > 0);

    const totalSeries = filtered.reduce((sum, b) => sum + b.series.length, 0);
    const bCountEl = document.getElementById('brand-visible-count');
    const sCountEl = document.getElementById('series-visible-count');
    if (bCountEl) bCountEl.textContent = filtered.length;
    if (sCountEl) sCountEl.textContent = totalSeries;

    if (filtered.length === 0) {
        container.innerHTML = '<div class="inner-box" style="text-align:center; padding:28px;">برند یا مدلی با این فیلتر پیدا نشد.</div>';
        return;
    }

    if (brandFilter.view === 'table') {
        let rows = '';
        filtered.forEach(b => {
            b.series.forEach(s => {
                const cm = window.brandCatLabels[s.cat];
                rows += `
                    <tr>
                        <td><strong>${b.nameFa} (${b.nameEn})</strong><div style="font-size:0.75rem; color:var(--text-muted);">${b.flag} ${b.countryFa}</div></td>
                        <td data-label="سری"><strong class="mono ltr">${s.name}</strong></td>
                        <td data-label="مدل‌های شاخص"><span class="badge badge-slate mono ltr">${s.models}</span></td>
                        <td data-label="کاربرد"><span class="badge ${cm.cls}">${cm.text}</span></td>
                        <td data-label="توضیح" style="font-size:0.8rem; color:var(--text-secondary);">${s.desc}</td>
                    </tr>
                `;
            });
        });
        container.innerHTML = `
            <div class="table-wrap" style="margin-top:0;">
                <table class="mobile-cards">
                    <thead><tr><th>برند و کشور</th><th>سری</th><th>مدل‌های شاخص</th><th>کاربرد</th><th>توضیح</th></tr></thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(b => {
        const seriesHTML = b.series.map(s => {
            const cm = window.brandCatLabels[s.cat];
            return `
                <div class="series-item">
                    <div>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px; flex-wrap:wrap;">
                            <strong class="mono ltr" style="font-size:0.9rem;">${s.name}</strong>
                            <span class="badge ${cm.cls}">${cm.text}</span>
                        </div>
                        <div style="margin-bottom:6px;"><span class="badge badge-blue mono ltr">${s.models}</span></div>
                        <p style="font-size:0.8rem; color:var(--text-secondary);">${s.desc}</p>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <article class="brand-card">
                <div class="brand-header">
                    <div>
                        <h3 style="font-size:1.1rem; font-weight:900;">${b.nameFa} <span style="color:var(--text-muted); font-weight:700;">(${b.nameEn})</span></h3>
                        <p style="font-size:0.82rem; color:var(--text-secondary); margin-top:2px;">${b.desc}</p>
                    </div>
                    <span class="badge badge-slate">${b.flag} ${b.countryFa}</span>
                </div>
                <div class="grid-3">${seriesHTML}</div>
            </article>
        `;
    }).join('');
}

window.setBrandCountry = function (c) {
    brandFilter.country = c;
    document.querySelectorAll('[data-bcountry]').forEach(btn => btn.classList.toggle('active', btn.dataset.bcountry === c));
    renderBrands();
};

window.setBrandCat = function (c) {
    brandFilter.cat = c;
    document.querySelectorAll('[data-bcat]').forEach(btn => btn.classList.toggle('active-blue', btn.dataset.bcat === c));
    renderBrands();
};

window.filterBrands = function () {
    brandFilter.search = document.getElementById('brand-search-input').value;
    renderBrands();
};

window.setBrandView = function (v) {
    brandFilter.view = v;
    document.getElementById('brand-view-cards').classList.toggle('active-blue', v === 'cards');
    document.getElementById('brand-view-table').classList.toggle('active-blue', v === 'table');
    renderBrands();
};

window.addEventListener('DOMContentLoaded', renderBrands);
