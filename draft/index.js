
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. USER LOGIN STATUS
    ====================================== */

    const loggedInEmail = sessionStorage.getItem("loggedInEmail");

    const loginLink = document.getElementById("loginLink");
    const profileLink = document.getElementById("profileLink");
    const registerLink = document.getElementById("registerLink");

    if (loggedInEmail) {
        if (loginLink) loginLink.hidden = true;
        if (profileLink) profileLink.hidden = false;
        if (registerLink) registerLink.hidden = true;
    } else {
        if (loginLink) loginLink.hidden = false;
        if (profileLink) profileLink.hidden = true;
        if (registerLink) registerLink.hidden = false;
    }


    /* =====================================
       2. RESPONSIVE NAVIGATION
       Desktop: Above 850px
       Tablet: 651px - 850px
       Mobile: 650px and below
    ====================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    const responsiveMenu = window.matchMedia("(max-width: 850px)");

    function closeMenu() {
        if (!menuToggle || !navbar) return;

        menuToggle.classList.remove("active");
        navbar.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    function updateNavigation() {
        if (!responsiveMenu.matches) {
            closeMenu();
        }
    }

    if (menuToggle && navbar) {

        // Open and close the navigation menu.
        menuToggle.addEventListener("click", function () {

            const isOpen = menuToggle.classList.toggle("active");

            navbar.classList.toggle("show", isOpen);

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        // Close menu when a navigation link is clicked.
        navbar.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });

        // Close menu when Escape is pressed.
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        // Reset menu when returning to desktop width.
        responsiveMenu.addEventListener("change", updateNavigation);

        window.addEventListener("resize", updateNavigation);
    }


    /* =====================================
       3. ACTIVE NAVIGATION LINK
    ====================================== */

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");

        });

    });


    /* =====================================
       4. HERO AUTOMATIC SLIDESHOW
    ====================================== */

    const slides = document.querySelectorAll(".hero-slideshow .slide");

    const indicators = document.querySelectorAll(
        ".slide-indicators .indicator"
    );

    let currentSlide = 0;

    function showSlide(index) {

        slides.forEach(function (slide) {
            slide.classList.remove("active");
        });

        indicators.forEach(function (indicator) {
            indicator.classList.remove("active");
        });

        slides[index].classList.add("active");

        if (indicators[index]) {
            indicators[index].classList.add("active");
        }
    }

    function nextSlide() {

        if (slides.length === 0) return;

        currentSlide = (currentSlide + 1) % slides.length;

        showSlide(currentSlide);
    }

    if (slides.length > 0) {

        showSlide(currentSlide);

        // Change image every 4 seconds.
        window.setInterval(nextSlide, 4000);

    }


    /* =====================================
       5. FOOTER YEAR
    ====================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================
       6. INITIAL RESPONSIVE CHECK
    ====================================== */

    updateNavigation();

    /* =====================================
   ACTIVATE BSEMC NAVIGATION
   When Explore More is clicked
===================================== */

const exploreButton = document.querySelector(
    '.hero-buttons a[href="#BSEMC"]'
);

const bsemcNavLink = document.querySelector(
    '.navbar .nav-link[href="#BSEMC"]'
);

    if (exploreButton && bsemcNavLink) {

        exploreButton.addEventListener("click", function () {

            navLinks.forEach(function (link) {
                link.classList.remove("active");
            });

            bsemcNavLink.classList.add("active");

        });

    }

    // DARK MODE TOGGLE
    const themeToggle = document.getElementById("themeToggle");

    // Load saved theme
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️";
    }

    // Toggle theme
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");

            const isDarkMode = document.body.classList.contains("dark-mode");

            themeToggle.textContent = isDarkMode ? "☀️" : "🌙";

            localStorage.setItem("theme", isDarkMode ? "dark" : "light");

            themeToggle.setAttribute(
                "aria-label",
                isDarkMode ? "Switch to light mode" : "Switch to dark mode"
            );
        });
    }
});
