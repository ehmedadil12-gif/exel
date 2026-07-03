/* ============================================================
   script.js - جافا سكريبت موحد لجميع الصفحات
   ============================================================ */

(function() {

    // ==========================================================
    // 1. تبديل الثيم (ليلي / نهاري)
    // ==========================================================
    function initTheme() {
        const toggle = document.getElementById('themeToggle');
        if (!toggle) return;

        const html = document.documentElement;
        const thumb = document.querySelector('.toggle-thumb');

        // استعادة الثيم من localStorage
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            html.setAttribute('data-theme', 'dark');
            if (thumb) thumb.style.transform = 'translateX(20px)';
        }

        // حدث النقر على زر التبديل
        toggle.addEventListener('click', function(e) {
            e.stopPropagation();
            if (html.getAttribute('data-theme') === 'dark') {
                html.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                if (thumb) thumb.style.transform = 'translateX(0)';
            } else {
                html.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                if (thumb) thumb.style.transform = 'translateX(20px)';
            }
        });
    }

    // ==========================================================
    // 2. التبويبات (Tabs)
    // ==========================================================
    function initTabs() {
        const tabs = document.querySelectorAll('.tab-btn');
        if (!tabs.length) return;

        // الحصول على جميع محتويات التبويبات
        const contents = {};
        tabs.forEach(btn => {
            const target = btn.dataset.tab;
            if (target) {
                contents[target] = document.getElementById(target);
            }
        });

        tabs.forEach(btn => {
            btn.addEventListener('click', function() {
                // إزالة active من جميع الأزرار والمحتويات
                tabs.forEach(b => b.classList.remove('active'));
                Object.values(contents).forEach(c => {
                    if (c) c.classList.remove('active');
                });

                // تفعيل المطلوب
                this.classList.add('active');
                const target = this.dataset.tab;
                if (contents[target]) {
                    contents[target].classList.add('active');
                }
            });
        });
    }

    // ==========================================================
    // 3. تفعيل الروابط النشطة (Active Link)
    // ==========================================================
    function initActiveLink() {
        const links = document.querySelectorAll('.nav-links a');
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';

        links.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // ==========================================================
    // 4. تهيئة كل شيء عند تحميل الصفحة
    // ==========================================================
    document.addEventListener('DOMContentLoaded', function() {
        initTheme();
        initTabs();
        initActiveLink();
    });

})();