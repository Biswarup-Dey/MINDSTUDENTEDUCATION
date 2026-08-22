/* =========================================
   MIND STUDENT EDUCATION
   TESTS JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================
       ELEMENTS
    ====================================== */

    const testTabs =
        document.querySelectorAll(".test-tab");

    const testCards =
        document.querySelectorAll(".test-card");

    const searchInput =
        document.querySelector("#testSearch");

    const noTests =
        document.querySelector("#noTests");

    const sidebar =
        document.querySelector(".sidebar");

    const mobileMenu =
        document.querySelector(".mobile-menu");

    const navLinks =
        document.querySelectorAll(
            ".sidebar .nav-item"
        );



    /* =====================================
       CURRENT FILTER
    ====================================== */

    let currentFilter = "all";



    /* =====================================
       FILTER TESTS
    ====================================== */

    function filterTests() {

        const searchTerm =
            searchInput
                ? searchInput.value
                    .toLowerCase()
                    .trim()
                : "";

        let visibleTests = 0;


        testCards.forEach(card => {

            const status =
                card.dataset.status;

            const title =
                card.dataset.title
                    .toLowerCase();


            /* -----------------------------
               STATUS FILTER
            ----------------------------- */

            const matchesFilter =
                currentFilter === "all" ||
                status === currentFilter;


            /* -----------------------------
               SEARCH FILTER
            ----------------------------- */

            const matchesSearch =
                title.includes(searchTerm);


            /* -----------------------------
               FINAL RESULT
            ----------------------------- */

            if (
                matchesFilter &&
                matchesSearch
            ) {

                card.style.display = "flex";

                visibleTests++;

            } else {

                card.style.display = "none";

            }

        });


        updateEmptyState(visibleTests);

    }



    /* =====================================
       EMPTY STATE
    ====================================== */

    function updateEmptyState(count) {

        if (!noTests) {
            return;
        }


        if (count === 0) {

            noTests.style.display = "block";

        } else {

            noTests.style.display = "none";

        }

    }



    /* =====================================
       TEST TABS
    ====================================== */

    testTabs.forEach(tab => {

        tab.addEventListener(
            "click",
            () => {


                /* -------------------------
                   Remove active state
                ------------------------- */

                testTabs.forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });


                /* -------------------------
                   Activate clicked tab
                ------------------------- */

                tab.classList.add("active");


                /* -------------------------
                   Get filter
                ------------------------- */

                currentFilter =
                    tab.dataset.filter;


                /* -------------------------
                   Apply filter
                ------------------------- */

                filterTests();

            }
        );

    });



    /* =====================================
       SEARCH
    ====================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterTests
        );

    }



    /* =====================================
       MOBILE SIDEBAR
    ====================================== */

    if (mobileMenu && sidebar) {

        mobileMenu.addEventListener(
            "click",
            () => {

                sidebar.classList.toggle(
                    "open"
                );

            }
        );

    }



    /* =====================================
       CLOSE MOBILE SIDEBAR
       WHEN NAVIGATION IS CLICKED
    ====================================== */

    navLinks.forEach(link => {

        link.addEventListener(
            "click",
            () => {

                if (
                    window.innerWidth <= 800 &&
                    sidebar
                ) {

                    sidebar.classList.remove(
                        "open"
                    );

                }

            }
        );

    });



    /* =====================================
       CLOSE SIDEBAR WHEN CLICKING OUTSIDE
    ====================================== */

    document.addEventListener(
        "click",
        event => {

            if (
                window.innerWidth > 800 ||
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

                sidebar.classList.remove(
                    "open"
                );

            }

        }
    );



    /* =====================================
       ESCAPE KEY
       CLOSE MOBILE SIDEBAR
    ====================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                sidebar
            ) {

                sidebar.classList.remove(
                    "open"
                );

            }

        }
    );



    /* =====================================
       INITIALIZE
    ====================================== */

    filterTests();

});