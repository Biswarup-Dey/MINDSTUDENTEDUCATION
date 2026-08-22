/* =========================================
   MIND STUDENT EDUCATION
   NOTES JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================
       ELEMENTS
    ====================================== */

    const searchInput =
        document.querySelector("#notesSearch");

    const chapterFilter =
        document.querySelector("#chapterFilter");

    const noteCards =
        document.querySelectorAll(".note-card");

    const sidebar =
        document.querySelector(".sidebar");

    const mobileMenu =
        document.querySelector(".mobile-menu");

    const noteActions =
        document.querySelectorAll(".note-action");



    /* =====================================
       SEARCH + FILTER
    ====================================== */

    function filterNotes() {

        const searchTerm =
            searchInput.value
                .toLowerCase()
                .trim();

        const selectedChapter =
            chapterFilter.value;

        let visibleNotes = 0;


        noteCards.forEach(card => {

            const title =
                card.dataset.title
                    .toLowerCase();

            const chapter =
                card.dataset.chapter;


            const matchesSearch =
                title.includes(searchTerm);


            const matchesChapter =
                selectedChapter === "all" ||
                chapter === selectedChapter;


            if (
                matchesSearch &&
                matchesChapter
            ) {

                card.style.display = "flex";

                visibleNotes++;

            } else {

                card.style.display = "none";

            }

        });


        handleEmptyState(visibleNotes);

    }



    /* =====================================
       EMPTY STATE
    ====================================== */

    function handleEmptyState(count) {

        let emptyState =
            document.querySelector(".no-results");


        if (count === 0) {

            if (!emptyState) {

                emptyState =
                    document.createElement("div");

                emptyState.className =
                    "no-results";

                emptyState.innerHTML = `
                    <strong>
                        No notes found
                    </strong>

                    <p>
                        Try a different search or chapter.
                    </p>
                `;

                document
                    .querySelector(".notes-grid")
                    .appendChild(emptyState);

            }

        } else {

            if (emptyState) {

                emptyState.remove();

            }

        }

    }



    /* =====================================
       SEARCH INPUT
    ====================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterNotes
        );

    }



    /* =====================================
       CHAPTER FILTER
    ====================================== */

    if (chapterFilter) {

        chapterFilter.addEventListener(
            "change",
            filterNotes
        );

    }



    /* =====================================
       MOBILE SIDEBAR
    ====================================== */

    if (mobileMenu && sidebar) {

        mobileMenu.addEventListener(
            "click",
            () => {

                sidebar.classList.toggle("open");

            }
        );

    }



    /* =====================================
       CLOSE SIDEBAR AFTER NAVIGATION
    ====================================== */

    const navLinks =
        document.querySelectorAll(
            ".sidebar .nav-item"
        );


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
       NOTE OPEN
    ====================================== */

    noteActions.forEach(action => {

        action.addEventListener(
            "click",
            (event) => {

                event.preventDefault();


                const card =
                    action.closest(".note-card");


                const title =
                    card.querySelector("h2")
                        .textContent
                        .trim();


                /*
                    TEMPORARY BEHAVIOUR

                    Later this will open the actual
                    PDF/document uploaded by Sir.
                */

                alert(
                    `"${title}"\n\n` +
                    "The study material viewer will " +
                    "be connected when the backend " +
                    "and file storage are added."
                );

            }
        );

    });



    /* =====================================
       INITIAL FILTER
    ====================================== */

    filterNotes();

});