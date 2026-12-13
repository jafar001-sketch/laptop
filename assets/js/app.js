/* =====================================================================
   هسته مشترک تمام صفحات: تم روشن/تاریک، تشخیص آنلاین/آفلاین و ناوبری
   ===================================================================== */
(function () {
    const THEME_KEY = 'laptop_hw_guide_theme';
    let fontInjected = false;

    const NAV_ITEMS = [
        { id: 'home', href: 'index.html', label: '🏠 خانه' },
        { id: 'fundamentals', href: 'fundamentals.html', label: '۰. مبانی (GB/MB و رزولوشن)' },
        { id: 'basics', href: 'basics.html', label: '۱. پردازنده (G1 تا HX و AMD)' },
        { id: 'generations', href: 'generations.html', label: '۲. جدول نسل‌ها و رم DDR' },
        { id: 'brands', href: 'brands.html', label: '۳. ۲۲ برند لپ‌تاپ' },
        { id: 'ports', href: 'ports.html', label: '۴. پورت‌ها و USB' },
        { id: 'gpu', href: 'gpu.html', label: '۵. کارت گرافیک (GPU)' },
        { id: 'advisor', href: 'advisor.html', label: '۶. دستیار خرید و تست' }
    ];

    function applyTheme(theme) {
        const safeTheme = theme === 'dark' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', safeTheme);
        const icon = document.getElementById('theme-icon');
        const label = document.getElementById('theme-label');
        if (icon) icon.textContent = safeTheme === 'dark' ? '☀️' : '🌙';
        if (label) label.textContent = safeTheme === 'dark' ? 'حالت روشن' : 'حالت تاریک';
    }

    function getSavedTheme() {
        try {
            return localStorage.getItem(THEME_KEY) || 'light';
        } catch (e) {
            return 'light';
        }
    }

    window.toggleTheme = function () {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
            localStorage.setItem(THEME_KEY, next);
        } catch (e) {
            // نادیده گرفتن در حالت مرورگر محدود
        }
    };

    function setStatusBadge(isOnlineWithFont, text) {
        const badge = document.getElementById('net-status-badge');
        const label = document.getElementById('net-status-text');
        if (!badge || !label) return;
        badge.classList.toggle('offline', !isOnlineWithFont);
        label.textContent = text;
    }

    function injectVazirmatnFont() {
        if (fontInjected) {
            setStatusBadge(true, 'آنلاین • فونت وزیرمتن فعال');
            return;
        }
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css';
        link.onload = () => {
            fontInjected = true;
            setStatusBadge(true, 'آنلاین • فونت وزیرمتن فعال');
        };
        link.onerror = () => {
            setStatusBadge(false, 'حالت آفلاین • فونت سیستم');
        };
        document.head.appendChild(link);
    }

    async function detectConnectivityAndLoadFont() {
        if (!navigator.onLine) {
            setStatusBadge(false, 'حالت آفلاین • فونت سیستم');
            return;
        }
        if (fontInjected) {
            setStatusBadge(true, 'آنلاین • فونت وزیرمتن فعال');
            return;
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1800);

        try {
            await fetch('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css', {
                mode: 'no-cors',
                cache: 'no-store',
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            injectVazirmatnFont();
        } catch (err) {
            clearTimeout(timeoutId);
            setStatusBadge(false, 'حالت آفلاین • فونت سیستم');
        }
    }

    function renderSharedLayout() {
        const activePage = document.body.dataset.page || 'home';
        const headerEl = document.getElementById('site-header');
        if (headerEl) {
            const navHTML = NAV_ITEMS.map(item =>
                `<a href="${item.href}" class="nav-link${item.id === activePage ? ' active' : ''}">${item.label}</a>`
            ).join('');

            headerEl.innerHTML = `
                <div class="container">
                    <div class="header-top">
                        <a href="index.html" class="brand-area">
                            <div class="brand-logo" aria-hidden="true">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                                    <line x1="2" y1="20" x2="22" y2="20"></line>
                                </svg>
                            </div>
                            <div>
                                <div class="brand-title">مرجع جامع سخت‌افزار کامپیوتر و لپ‌تاپ</div>
                                <div class="brand-sub">پردازنده‌ها (G1/G4/G7 تا Ultra)، نسل‌های رم، ۲۲ برند جهانی و ژاپنی، پورت‌ها و گرافیک</div>
                            </div>
                        </a>
                        <div class="header-actions">
                            <span id="net-status-badge" class="status-badge" title="تشخیص هوشمند اتصال اینترنت و فونت">
                                <span class="status-dot"></span>
                                <span id="net-status-text">در حال بررسی...</span>
                            </span>
                            <button id="theme-toggle-btn" class="theme-btn" type="button" onclick="toggleTheme()" title="تغییر حالت روشن و تاریک">
                                <span id="theme-icon">🌙</span>
                                <span id="theme-label">حالت تاریک</span>
                            </button>
                            <a href="advisor.html" class="btn-advisor-jump">🎯 دستیار خرید</a>
                        </div>
                    </div>
                    <nav class="nav-bar" aria-label="بخش‌های راهنما">
                        ${navHTML}
                    </nav>
                </div>
            `;
        }

        const footerEl = document.getElementById('site-footer');
        if (footerEl) {
            footerEl.innerHTML = `
                <div class="container">
                    <strong>مرجع جامع و هوشمند سخت‌افزار کامپیوتر و لپ‌تاپ</strong> — نسخه چندبخشی و بهینه‌شده برای GitHub Pages •
                    <a href="index.html">صفحه اصلی</a> •
                    <a href="fundamentals.html">مبانی و رزولوشن</a> •
                    <a href="basics.html">پسوندهای CPU</a> •
                    <a href="generations.html">نسل‌ها و رم</a> •
                    <a href="brands.html">برندها</a> •
                    <a href="ports.html">پورت‌ها</a> •
                    <a href="gpu.html">گرافیک</a> •
                    <a href="advisor.html">دستیار خرید</a>
                </div>
            `;
        }
    }

    // اعمال سریع تم ذخیره شده قبل از نمایش
    applyTheme(getSavedTheme());

    window.addEventListener('online', detectConnectivityAndLoadFont);
    window.addEventListener('offline', () => {
        setStatusBadge(false, 'حالت آفلاین • فونت سیستم');
    });

    window.addEventListener('DOMContentLoaded', () => {
        renderSharedLayout();
        applyTheme(getSavedTheme());
        detectConnectivityAndLoadFont();
    });
})();
