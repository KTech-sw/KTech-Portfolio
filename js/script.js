
// =====================================
// KTECH TECHNOLOGIES
// MAIN JAVASCRIPT
// =====================================


// STEP 1: MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");


// Open and close mobile menu
menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// Close menu after clicking a navigation link
navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

    });

});


// Close menu when clicking outside
document.addEventListener("click", function (event) {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

    }

});


// =====================================
// STEP 2: AUTOMATIC COPYRIGHT YEAR
// =====================================

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".hero-content, .hero-image, .section"
);

const revealObserver = new IntersectionObserver(
    function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});
// Active Navigation Link on Scroll
const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #services, #experience, #contact"
);

const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
    let currentSection = "";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});
// Hero Typing Animation
const typingText = document.getElementById("typing-text");

if (typingText) {
    const words = [
        "Software Engineer",
        "Full-Stack Developer",
        "Android Developer",
        "Technology Entrepreneur",
        "Founder of KTech Technologies"
    ];

    let wordIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent = currentWord.substring(0, characterIndex);

        let speed = isDeleting ? 50 : 100;

        if (!isDeleting && characterIndex === currentWord.length) {
            speed = 1500;
            isDeleting = true;
        } else if (isDeleting && characterIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 500;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}
// STEP 5: ANIMATED STATISTICS COUNTERS

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = Number(counter.dataset.target);
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {

                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );

                    const currentValue = Math.floor(
                        progress * target
                    );

                    counter.textContent = currentValue;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + "+";
                    }
                }

                requestAnimationFrame(updateCounter);

                observer.unobserve(counter);
            }
        });
    },
    {
        threshold: 0.5
    }
);

counters.forEach(function (counter) {
    counterObserver.observe(counter);
});
// STEP 6: ANIMATED SKILL PROGRESS BARS

const skillSection = document.querySelector("#skills");

if (skillSection) {

    const skillObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const progressBars =
                        skillSection.querySelectorAll(".skill-progress");

                    progressBars.forEach(function (bar) {

                        const targetWidth = bar.dataset.width;

                        bar.style.width = targetWidth;

                    });

                    observer.unobserve(skillSection);
                }
            });
        },
        {
            threshold: 0.3
        }
    );

    skillObserver.observe(skillSection);
}

// STEP 7: PROJECT CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedFilter = button.dataset.filter;

        // Update active filter button
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter project cards
        projectCards.forEach(function (card) {

            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                selectedFilter === category
            ) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});

// CONTACT FORM
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        formStatus.textContent =
            "The form is ready, but sending messages is not configured yet.";

        contactForm.reset();
    });
}
