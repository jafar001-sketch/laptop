/* منطق صفحه ۲: جدول نسل‌های CPU و استعلام سریع سال ساخت و رم */

const genFilter = { brand: 'all', ram: 'all', era: 'all', search: '', desc: true };

function renderGenTable() {
    const tbody = document.getElementById('gen-table-body');
    if (!tbody) return;

    const q = genFilter.search.toLowerCase().trim();
    const list = window.generationsData.filter(item => {
        if (genFilter.brand !== 'all' && item.brand !== genFilter.brand) return false;
        if (genFilter.era !== 'all' && item.era !== genFilter.era) return false;
        if (genFilter.ram !== 'all') {
            if (genFilter.ram === 'LPDDR') {
                if (!item.ramTags.some(t => t.includes('LPDDR'))) return false;
            } else if (!item.ramTags.includes(genFilter.ram)) {
                return false;
            }
        }
        if (q) {
            const hay = `${item.brand} ${item.series} ${item.arch} ${item.socket} ${item.release} ${item.ramDetail} ${item.example}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });

    list.sort((a, b) => genFilter.desc ? b.sortYear - a.sortYear : a.sortYear - b.sortYear);

    const visibleEl = document.getElementById('gen-visible-count');
    const totalEl = document.getElementById('gen-total-count');
    if (visibleEl) visibleEl.textContent = list.length;
    if (totalEl) totalEl.textContent = window.generationsData.length;

    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="table-empty-cell" style="text-align:center; padding:24px; color:var(--text-muted);">موردی با این فیلترها پیدا نشد.</td></tr>';
        return;
    }

    tbody.innerHTML = list.map(item => {
        let brandCls = 'badge-blue';
        if (item.brand === 'AMD') brandCls = 'badge-rose';
        else if (item.brand === 'Apple') brandCls = 'badge-purple';
        else if (item.brand === 'Qualcomm') brandCls = 'badge-amber';

        const ramBadges = item.ramTags.map(t => {
            const cls = t.includes('DDR5') ? 'badge-green' : (t.includes('DDR4') ? 'badge-blue' : 'badge-purple');
            return `<span class="badge ${cls} mono ltr">${t}</span>`;
        }).join(' ');

        return `
            <tr>
                <td><span class="badge ${brandCls}">${item.brand}</span><div style="font-weight:800; margin-top:4px;">${item.series}</div></td>
                <td data-label="معماری و سوکت"><strong>${item.arch}</strong><div style="font-size:0.75rem; color:var(--text-muted);">سوکت: <span class="mono ltr">${item.socket}</span></div></td>
                <td data-label="تاریخ عرضه" style="font-weight:700;">${item.release}</td>
                <td data-label="نوع رم و سرعت"><div style="margin-bottom:4px;">${ramBadges}</div><div style="font-size:0.75rem; color:var(--text-secondary);">${item.ramDetail}</div></td>
                <td data-label="مثال مدل معروف"><span class="badge badge-slate mono ltr">${item.example}</span></td>
            </tr>
        `;
    }).join('');
}

window.setGenBrand = function (b) {
    genFilter.brand = b;
    document.querySelectorAll('[data-gbrand]').forEach(btn => btn.classList.toggle('active', btn.dataset.gbrand === b));
    renderGenTable();
};

window.setGenRam = function (r) {
    genFilter.ram = r;
    document.querySelectorAll('[data-gram]').forEach(btn => btn.classList.toggle('active-blue', btn.dataset.gram === r));
    renderGenTable();
};

window.setGenEra = function (e) {
    genFilter.era = e;
    document.querySelectorAll('[data-gera]').forEach(btn => btn.classList.toggle('active', btn.dataset.gera === e));
    renderGenTable();
};

window.filterGenTable = function () {
    genFilter.search = document.getElementById('gen-table-search').value;
    renderGenTable();
};

window.toggleGenSort = function () {
    genFilter.desc = !genFilter.desc;
    document.getElementById('gen-sort-btn').textContent = genFilter.desc ? '⬇️ جدیدترین به قدیمی‌ترین' : '⬆️ قدیمی‌ترین به جدیدترین';
    renderGenTable();
};

window.quickGenLookup = function (model) {
    const input = document.getElementById('gen-lookup-input');
    if (input) input.value = model;
    window.runGenLookup(model);
};

window.runGenLookup = function (val) {
    const box = document.getElementById('gen-lookup-result');
    if (!box) return;
    const q = val.toLowerCase().trim();
    if (q.length < 2) {
        box.classList.add('hidden');
        return;
    }

    let match = null;
    if (q.includes('celeron')) {
        match = window.generationsData.find(g => g.series.startsWith('Celeron'));
    } else if (q.includes('pentium')) {
        match = window.generationsData.find(g => g.series.startsWith('Pentium'));
    } else if (q.includes('atom')) {
        match = window.generationsData.find(g => g.series.startsWith('Atom'));
    } else if (q.includes('xeon')) {
        match = window.generationsData.find(g => g.series.startsWith('Xeon'));
    } else if (/core\s*m[357]?/i.test(q) || /\bm[357]-\d/i.test(q)) {
        match = window.generationsData.find(g => g.series.startsWith('Core M'));
    } else if (q.includes('athlon')) {
        match = window.generationsData.find(g => g.series.startsWith('Athlon'));
    } else if (q.includes('threadripper')) {
        match = window.generationsData.find(g => g.series.includes('Threadripper'));
    } else if (/\bapple\b|\bm([1-4])\b/i.test(q)) {
        const m = q.match(/\bm([1-4])\b/i);
        if (m) match = window.generationsData.find(g => g.brand === 'Apple' && g.genNum === parseInt(m[1], 10));
    } else if (q.includes('snapdragon')) {
        match = window.generationsData.find(g => g.brand === 'Qualcomm');
    } else if (/\bn(100|150|200|305)\b/i.test(q)) {
        match = window.generationsData.find(g => g.series.includes('N100'));
    } else if (q.includes('ryzen')) {
        const ai = q.match(/ai\s*\d*\s*(hx\s*)?([34]\d{2})/i);
        if (ai) {
            match = window.generationsData.find(g => g.brand === 'AMD' && g.genNum === parseInt(ai[2][0], 10) * 100);
        } else {
            const num = q.match(/\b([1-9])\d{3}/);
            if (num) match = window.generationsData.find(g => g.brand === 'AMD' && g.genNum === parseInt(num[1], 10) * 1000);
        }
    } else if (/\bfx-?\d{4}/i.test(q) || /\ba10-?\d{4}/i.test(q)) {
        match = window.generationsData.find(g => g.brand === 'AMD' && g.genNum === 0);
    } else if (q.includes('ultra')) {
        const u = q.match(/\b([123])\d{2}/);
        if (u) match = window.generationsData.find(g => g.brand === 'Intel' && g.genNum === parseInt(u[1], 10) * 100);
    } else if (/\b10\d{2}g[147]\b/i.test(q)) {
        match = window.generationsData.find(g => g.brand === 'Intel' && g.genNum === 10);
    } else if (/\b11\d{2}g[47]\b/i.test(q)) {
        match = window.generationsData.find(g => g.brand === 'Intel' && g.genNum === 11);
    } else {
        const i14 = q.match(/\b(1[0-4])\d{3}/);
        const i9 = q.match(/\b([2-9])\d{3}/);
        if (i14) match = window.generationsData.find(g => g.brand === 'Intel' && g.genNum === parseInt(i14[1], 10));
        else if (i9) match = window.generationsData.find(g => g.brand === 'Intel' && g.genNum === parseInt(i9[1], 10));
    }

    box.classList.remove('hidden');
    if (match) {
        box.innerHTML = `
            <div class="grid-3" style="font-size:0.82rem;">
                <div><span style="color:#94a3b8; display:block;">نسل و معماری:</span><strong style="color:#38bdf8;">${match.series} (${match.arch})</strong></div>
                <div><span style="color:#94a3b8; display:block;">تاریخ دقیق عرضه:</span><strong style="color:#fff;">${match.release}</strong></div>
                <div><span style="color:#94a3b8; display:block;">رم سازگار و سوکت:</span><strong style="color:#34d399;">${match.ramDetail} • سوکت ${match.socket}</strong></div>
            </div>
        `;
    } else {
        box.innerHTML = '<div style="font-size:0.82rem; color:#cbd5e1;">مدل را کامل‌تر بنویسید (مثلاً <span class="mono ltr">i5-1035G1</span>، <span class="mono ltr">i7-12700H</span>، <span class="mono ltr">Ryzen 7 7800X3D</span> یا <span class="mono ltr">Apple M4</span>).</div>';
    }
};

window.addEventListener('DOMContentLoaded', () => {
    renderGenTable();
});
