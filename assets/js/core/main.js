/* =========================================
   MIND STUDENT EDUCATION
   MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       SMOOTH NAVIGATION
    ====================================== */

    const navLinks = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    navLinks.forEach(link => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");

            if (targetId === "#") {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });



    /* =====================================
       NAVBAR SCROLL EFFECT
    ====================================== */

    const navbar =
        document.querySelector(".navbar");

    if (navbar) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 30) {

                navbar.classList.add("scrolled");

            } else {

                navbar.classList.remove("scrolled");

            }

        });

    }



    /* =====================================
       FEATURE CARD INTERACTION
    ====================================== */

    const cards =
        document.querySelectorAll(".feature-card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.classList.add("hovered");

        });

        card.addEventListener("mouseleave", () => {

            card.classList.remove("hovered");

        });

    });



    /* =====================================
       CURRENT YEAR
    ====================================== */

    const yearElement =
        document.querySelector("[data-year]");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }

});