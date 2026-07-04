// Theme Toggle Utility
(function () {
    function applyTheme(theme) {
        const resolvedTheme = theme === 'dark' ? 'dark' : 'light';
        document.body.classList.toggle('dark-mode', resolvedTheme === 'dark');
        document.body.setAttribute('data-theme', resolvedTheme);
        document.documentElement.classList.toggle('dark-mode', resolvedTheme === 'dark');
        document.documentElement.setAttribute('data-theme', resolvedTheme);
        localStorage.setItem('theme', resolvedTheme);
        updateThemeIcon(resolvedTheme);
    }

    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        const preferredTheme = savedTheme || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        applyTheme(preferredTheme);
    }

    function toggleTheme() {
        const isDarkMode = document.body.classList.contains('dark-mode');
        applyTheme(isDarkMode ? 'light' : 'dark');
    }

    function updateThemeIcon(theme = null) {
        const isDarkMode = theme === 'dark' || document.body.classList.contains('dark-mode');
        const btn = document.getElementById('themeToggleBtn');
        if (btn) {
            btn.innerHTML = isDarkMode ? '☀️' : '🌙';
            btn.setAttribute('data-mode', isDarkMode ? 'dark' : 'light');
            btn.setAttribute('aria-pressed', isDarkMode ? 'true' : 'false');
            btn.title = isDarkMode ? 'Switch to light mode' : 'Switch to dark mode';
        }
    }

    function setupThemeButton() {
        const themeToggleBtn = document.getElementById('themeToggleBtn');
        if (themeToggleBtn) {
            themeToggleBtn.type = 'button';
            themeToggleBtn.removeEventListener('click', toggleTheme);
            themeToggleBtn.addEventListener('click', toggleTheme);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            initTheme();
            setupThemeButton();
        });
    } else {
        initTheme();
        setupThemeButton();
    }
})();
