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


    const history = (() => { try { return JSON.parse(localStorage.getItem("mse:practice-results") || "[]"); } catch { return []; } })();
    if (history.length) {
        const host = document.querySelector(".recent-results");
        if (host && !document.querySelector("#localPracticeHistory")) {
            const section = document.createElement("section");
            section.id = "localPracticeHistory";
            section.className = "recent-results";
            section.innerHTML = '<div class="card-header"><div><span class="card-label">LOCAL TEST HISTORY</span><h2>Recent practice attempts</h2></div></div>' +
                history.slice().reverse().map(item => '<article class="result-row"><div class="result-icon">T</div><div class="result-info"><span>MOCK TEST</span><h3></h3><p></p></div><div class="result-date"><span>COMPLETED</span><strong></strong></div><div class="result-score"><strong></strong><span></span></div></article>').join("");
            const rows = section.querySelectorAll(".result-row");
            history.slice().reverse().forEach((item,i) => { const row=rows[i]; row.querySelector("h3").textContent=item.test; row.querySelector("p").textContent=(item.correct??0)+" correct · "+(item.wrong??0)+" wrong · "+(item.unanswered??0)+" skipped"; row.querySelector(".result-date strong").textContent=new Date(item.date).toLocaleDateString("en-IN"); row.querySelector(".result-score strong").textContent=(item.percent??(item.score/item.total*100)).toFixed(1)+"%"; row.querySelector(".result-score span").textContent=item.score+" / "+item.total; });
            host.after(section);
        }
    }

});