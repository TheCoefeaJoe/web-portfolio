/* =========================================
   WHY EMC? - SHARED THEME CONTROLLER
   Saves the visitor's choice across all pages.
========================================= */
(function () {
    const root = document.documentElement;
    const savedTheme = localStorage.getItem("theme");
    const initialTheme = savedTheme === "dark" ? "dark" : "light";

    root.setAttribute("data-theme", initialTheme);

    function updateButtons(theme) {
        document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
            const dark = theme === "dark";
            button.textContent = dark ? "☀️" : "🌙";
            button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
            button.setAttribute("title", dark ? "Switch to light mode" : "Switch to dark mode");
            button.setAttribute("aria-pressed", String(dark));
        });
    }

    function setTheme(theme) {
        root.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        updateButtons(theme);
    }

    document.addEventListener("DOMContentLoaded", function () {
        updateButtons(root.getAttribute("data-theme") || "light");

        document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
            button.addEventListener("click", function () {
                const current = root.getAttribute("data-theme");
                setTheme(current === "dark" ? "light" : "dark");
            });
        });
    });
})();