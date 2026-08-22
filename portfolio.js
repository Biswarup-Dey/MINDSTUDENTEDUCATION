/* =========================================
   MIND STUDENT EDUCATION
   PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================
       ELEMENTS
    ====================================== */

    const sidebar =
        document.querySelector(".sidebar");

    const mobileMenu =
        document.querySelector(".mobile-menu");

    const navLinks =
        document.querySelectorAll(
            ".sidebar .nav-item"
        );

    const downloadButton =
        document.querySelector("#downloadPortfolio");



    /* =====================================
       MOBILE SIDEBAR
    ====================================== */

    if (mobileMenu && sidebar) {

        mobileMenu.addEventListener("click", () => {

            sidebar.classList.toggle("open");

        });

    }



    /* =====================================
       CLOSE SIDEBAR AFTER NAVIGATION
    ====================================== */

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (
                window.innerWidth <= 850 &&
                sidebar
            ) {

                sidebar.classList.remove("open");

            }

        });

    });



    /* =====================================
       CLOSE SIDEBAR WHEN CLICKING OUTSIDE
    ====================================== */

    document.addEventListener("click", event => {

        if (
            window.innerWidth > 850 ||
            !sidebar ||
            !sidebar.classList.contains("open")
        ) {
            return;
        }


        const clickedInsideSidebar =
            sidebar.contains(event.target);

        const clickedMenu =
            mobileMenu &&
            mobileMenu.contains(event.target);


        if (
            !clickedInsideSidebar &&
            !clickedMenu
        ) {

            sidebar.classList.remove("open");

        }

    });



    /* =====================================
       ESCAPE KEY
    ====================================== */

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            sidebar
        ) {

            sidebar.classList.remove("open");

        }

    });



    /* =====================================
       DOWNLOAD PORTFOLIO
    ====================================== */

    if (downloadButton) {

        downloadButton.addEventListener(
            "click",
            () => {

                /*
                    TEMPORARY DEMO

                    Later this button can generate
                    an actual PDF portfolio containing:

                    - Student information
                    - Test scores
                    - Class rank
                    - Achievements
                    - Teacher remarks
                    - Academic history
                */

                alert(
                    "Portfolio download will be connected " +
                    "to the student report system later."
                );

            }
        );

    }



    /* =====================================
       MINI PROGRESS BAR ANIMATION
    ====================================== */

    const progressBars =
        document.querySelectorAll(
            ".mini-progress div"
        );


    progressBars.forEach((bar, index) => {

        const finalWidth =
            bar.style.width;


        bar.style.width = "0";


        setTimeout(() => {

            bar.style.width =
                finalWidth;

        }, 150 + (index * 100));

    });



    /* =====================================
       PORTFOLIO STAT ANIMATION
    ====================================== */

    const statCards =
        document.querySelectorAll(
            ".portfolio-stat"
        );


    statCards.forEach((card, index) => {

        card.style.opacity = "0";

        card.style.transform =
            "translateY(8px)";


        setTimeout(() => {

            card.style.transition =
                "opacity 0.4s ease, " +
                "transform 0.4s ease";

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";

        }, 100 + (index * 80));

    });



    /* =====================================
       PERFORMANCE ROW HOVER
    ====================================== */

    const performanceRows =
        document.querySelectorAll(
            ".table-row"
        );


    performanceRows.forEach(row => {

        row.addEventListener(
            "click",
            () => {

                const testName =
                    row.querySelector(
                        "strong"
                    )?.textContent.trim();


                if (testName) {

                    console.log(
                        `Selected test: ${testName}`
                    );

                }

            }
        );

    });



    /* =====================================
       INITIALIZE
    ====================================== */

    console.log(
        "Mind Student Education Portfolio loaded."
    );

});