/* =========================================
   MIND STUDENT EDUCATION
   RESULTS JAVASCRIPT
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

    const viewButtons =
        document.querySelectorAll(".view-result");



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
       RESULT VIEW BUTTONS
    ====================================== */

    viewButtons.forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();


            const resultRow =
                button.closest(".result-row");


            if (!resultRow) {
                return;
            }


            const testName =
                resultRow
                    .querySelector("h3")
                    ?.textContent
                    .trim();


            const score =
                resultRow
                    .querySelector(".result-score strong")
                    ?.textContent
                    .trim();


            /*
                TEMPORARY DEMO BEHAVIOUR

                Later this will open a proper
                result-details.html page containing:

                - Questions
                - Correct answers
                - Wrong answers
                - Marks
                - Time taken
                - Teacher remarks
            */

            alert(
                `${testName}\n\n` +
                `Your Score: ${score}\n\n` +
                `Detailed result viewer will be ` +
                `connected to the test system later.`
            );

        });

    });



    /* =====================================
       CHART BAR ANIMATION
    ====================================== */

    const chartBars =
        document.querySelectorAll(".chart-bar");


    chartBars.forEach((bar, index) => {

        const finalHeight =
            bar.style.height;


        bar.style.height = "0";


        setTimeout(() => {

            bar.style.height =
                finalHeight;

        }, 100 + (index * 100));

    });



    /* =====================================
       RESULT CARD HOVER INFORMATION
    ====================================== */

    const resultRows =
        document.querySelectorAll(".result-row");


    resultRows.forEach(row => {

        row.addEventListener("mouseenter", () => {

            row.style.cursor = "pointer";

        });

    });

});