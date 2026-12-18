/* =========================================
   MIND STUDENT EDUCATION
   UPDATES JAVASCRIPT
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

    const updateTabs =
        document.querySelectorAll(".update-tab");

    const updateCards =
        document.querySelectorAll(".update-card");

    const searchInput =
        document.querySelector("#updateSearch");

    const noUpdates =
        document.querySelector("#noUpdates");

    const readButtons =
        document.querySelectorAll(".read-button");



    /* =====================================
       CURRENT FILTER
    ====================================== */

    let currentFilter = "all";



    /* =====================================
       FILTER UPDATES
    ====================================== */

    function filterUpdates() {

        const searchTerm =
            searchInput
                ? searchInput.value
                    .toLowerCase()
                    .trim()
                : "";

        let visibleUpdates = 0;


        updateCards.forEach(card => {

            const type =
                card.dataset.type;

            const title =
                card.dataset.title
                    .toLowerCase();


            /* -----------------------------
               CATEGORY FILTER
            ----------------------------- */

            const matchesFilter =
                currentFilter === "all" ||
                type === currentFilter;


            /* -----------------------------
               SEARCH FILTER
            ----------------------------- */

            const matchesSearch =
                title.includes(searchTerm);


            /* -----------------------------
               SHOW / HIDE
            ----------------------------- */

            if (
                matchesFilter &&
                matchesSearch
            ) {

                card.style.display = "flex";

                visibleUpdates++;

            } else {

                card.style.display = "none";

            }

        });


        updateEmptyState(visibleUpdates);

    }



    /* =====================================
       EMPTY STATE
    ====================================== */

    function updateEmptyState(count) {

        if (!noUpdates) {
            return;
        }


        if (count === 0) {

            noUpdates.style.display = "block";

        } else {

            noUpdates.style.display = "none";

        }

    }



    /* =====================================
       UPDATE TABS
    ====================================== */

    updateTabs.forEach(tab => {

        tab.addEventListener("click", () => {


            /* Remove active */

            updateTabs.forEach(item => {

                item.classList.remove("active");

            });


            /* Activate selected tab */

            tab.classList.add("active");


            /* Get filter */

            currentFilter =
                tab.dataset.filter;


            /* Apply filter */

            filterUpdates();

        });

    });



    /* =====================================
       SEARCH
    ====================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterUpdates
        );

    }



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
       READ BUTTONS
    ====================================== */

    readButtons.forEach(button => {

        /*
            Only handle actual buttons.

            Links such as "Start →" and
            "View Notes →" should continue
            working normally.
        */

        if (
            button.tagName.toLowerCase() !== "button"
        ) {

            return;

        }


        button.addEventListener(
            "click",
            () => {

                const card =
                    button.closest(".update-card");


                if (!card) {
                    return;
                }


                const title =
                    card.querySelector("h2")
                        ?.textContent
                        .trim();


                if (title) {

                    alert(
                        `${title}\n\n` +
                        "Detailed announcement viewer " +
                        "will be connected later."
                    );

                }

            }
        );

    });



    /* =====================================
       FEATURED UPDATE
    ====================================== */

    const featuredUpdate =
        document.querySelector(".featured-update");


    if (featuredUpdate) {

        featuredUpdate.style.opacity = "0";

        featuredUpdate.style.transform =
            "translateY(8px)";


        setTimeout(() => {

            featuredUpdate.style.transition =
                "opacity 0.45s ease, " +
                "transform 0.45s ease";

            featuredUpdate.style.opacity = "1";

            featuredUpdate.style.transform =
                "translateY(0)";

        }, 100);

    }



    /* =====================================
       UPDATE CARD ANIMATION
    ====================================== */

    updateCards.forEach((card, index) => {

        card.style.opacity = "0";

        card.style.transform =
            "translateY(8px)";


        setTimeout(() => {

            card.style.transition =
                "opacity 0.35s ease, " +
                "transform 0.35s ease";

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";

        }, 150 + (index * 80));

    });



    /* =====================================
       INITIALIZE
    ====================================== */

    filterUpdates();


    console.log(
        "Mind Student Education Updates loaded."
    );

});