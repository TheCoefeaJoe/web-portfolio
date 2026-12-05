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
       4. BSEMC SECTION AUTOMATIC SLIDESHOW
    ====================================== */

    const slides = document.querySelectorAll(".BSEMC-slideshow .slide");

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

        if (slides[index]) slides[index].classList.add("active");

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

        // Change BSEMC slideshow image every 4 seconds.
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
});


/* =====================================
   7. JOB OPPORTUNITY CARD POPUPS
===================================== */
document.addEventListener("DOMContentLoaded", function () {
    const jobDetails = {
        "game-developer": {
            title: "Game Developer",
            description: "BSEMC graduates can apply their technical and creative skills to design, develop, and produce interactive video games. They can create game mechanics, program characters, build virtual environments, design levels, develop animations, and implement interactive features using game development technologies.",
            responsibilities: [
                "Gameplay Programmer",
                "Game Designer",
                "Level Designer",
                "Game Developer",
                "Game Tester / QA Tester",
                "Technical Artist",
                "Game UI Designer"
            ],
            skills: [
                "Programming fundamentals and problem-solving",
                "Game engines such as Unity or Unreal Engine",
                "Debugging and logical thinking",
                "Teamwork and creative design"
            ]
        },
        "animator": {
            title: "Animator",
            description: "BSEMC graduates understand game engines, 3D pipelines, rigging mechanics, and technical art, making them valuable to both animation studios and game development companies.",
            responsibilities: [
                "2D Animator",
                "3D Animator",
                "Character Animator",
                "Storyboard Artist",
                "Motion Graphics Animator",
                "Rigging Artist",
                "Visual Effects (VFX) Artist"
            ],
            skills: [
                "Drawing, timing, and visual storytelling",
                "2D or 3D animation software",
                "Observation and attention to detail",
                "Patience, creativity, and communication"
            ]
        },
        "graphic-designer": {
            title: "Graphic Designer",
            description: "BSEMC graduates bring UI/UX design, web layout logic, and interactive asset creation to traditional graphic design, allowing them to design not just for print and social media, but also for apps, websites, and video game interfaces.",
            responsibilities: [
                "Graphic Designer",
                "Brand Identity Designer",
                "Layout Artist",
                "Advertising Designer",
                "Social Media Designer",
                "UI Designer",
                "Digital Illustrator"
            ],
            skills: [
                "Typography, color, and layout principles",
                "Illustration and image-editing tools",
                "Visual communication and creativity",
                "Portfolio development and client communication"
            ]
        },
        "multimedia-artist": {
            title: "Multimedia Artist",
            description: "BSEMC blends computing with creative media, graduates go beyond standard video editing, they can handle interactive media, motion graphics, basic VFX, AR/VR assets, and web/app multimedia integration.",
            responsibilities: [
                "Multimedia Artist",
                "Multimedia Designer",
                "Video Editor",
                "Motion Graphics Designer",
                "Digital Content Creator",
                "VFX Artist",
                "Digital Media Producer"
            ],
            skills: [
                "Video, audio, and image editing",
                "Motion graphics and digital illustration",
                "Creative storytelling and composition",
                "Adaptability and project organization"
            ]
        }
    };

    const modal = document.getElementById("jobModal");
    const title = document.getElementById("jobModalTitle");
    const description = document.getElementById("jobModalDescription");
    const responsibilities = document.getElementById("jobResponsibilities");
    const skills = document.getElementById("jobSkills");
    const cards = document.querySelectorAll(".service-card[data-job]");
    let lastFocusedCard = null;

    if (!modal || !title || !description || !responsibilities || !skills) return;

    function fillList(element, items) {
        element.replaceChildren();
        items.forEach(function (item) {
            const li = document.createElement("li");
            li.textContent = item;
            element.appendChild(li);
        });
    }

    function openJobModal(jobKey, card) {
        const details = jobDetails[jobKey];
        if (!details) return;

        lastFocusedCard = card || document.activeElement;
        title.textContent = details.title;
        description.textContent = details.description;
        fillList(responsibilities, details.responsibilities);
        fillList(skills, details.skills);

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.documentElement.classList.add("modal-open");

        const closeButton = modal.querySelector(".job-modal-close");
        if (closeButton) closeButton.focus();
    }

    function closeJobModal() {
        if (!modal.classList.contains("is-open")) return;

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.documentElement.classList.remove("modal-open");

        if (lastFocusedCard) lastFocusedCard.focus();
    }

    cards.forEach(function (card) {
        card.addEventListener("click", function () {
            openJobModal(card.dataset.job, card);
        });
    });

    modal.querySelectorAll("[data-close-job-modal]").forEach(function (control) {
        control.addEventListener("click", closeJobModal);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeJobModal();
    });
});
