/* =========================================
   MIND STUDENT EDUCATION
   STUDENTS MANAGEMENT JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       ELEMENTS
    ====================================== */

    const sidebar =
        document.querySelector(".admin-sidebar");

    const mobileMenu =
        document.querySelector("#adminMobileMenu");

    const notificationButton =
        document.querySelector("#notificationButton");

    const addStudentButton =
        document.querySelector("#addStudentButton");

    const searchInput =
        document.querySelector("#studentSearch");

    const classFilter =
        document.querySelector("#classFilter");

    const statusFilter =
        document.querySelector("#statusFilter");

    const paymentFilter =
        document.querySelector("#paymentFilter");

    const studentRows =
        document.querySelectorAll(".student-row");

    const noStudents =
        document.querySelector("#noStudents");

    const studentCount =
        document.querySelector("#studentCount");

    const previousPage =
        document.querySelector("#previousPage");

    const nextPage =
        document.querySelector("#nextPage");



    /* =====================================
       MOBILE SIDEBAR
    ====================================== */

    if (mobileMenu && sidebar) {

        mobileMenu.addEventListener("click", () => {

            sidebar.classList.toggle("open");

        });

    }


    document.addEventListener("click", event => {

        if (
            window.innerWidth > 900 ||
            !sidebar ||
            !sidebar.classList.contains("open")
        ) {
            return;
        }

        const insideSidebar =
            sidebar.contains(event.target);

        const clickedMenu =
            mobileMenu &&
            mobileMenu.contains(event.target);

        if (!insideSidebar && !clickedMenu) {

            sidebar.classList.remove("open");

        }

    });


    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            sidebar
        ) {

            sidebar.classList.remove("open");

        }

    });



    /* =====================================
       NOTIFICATIONS
    ====================================== */

    if (notificationButton) {

        notificationButton.addEventListener(
            "click",
            () => {

                alert(
                    "You have 4 notifications:\n\n" +
                    "• 4 payment records need attention\n" +
                    "• New student registration\n" +
                    "• New payment submitted\n" +
                    "• Recent Physics test completed"
                );

            }
        );

    }



    /* =====================================
       STUDENT FILTERING
    ====================================== */

    function filterStudents() {

        const searchTerm =
            searchInput
                ? searchInput.value
                    .toLowerCase()
                    .trim()
                : "";

        const selectedClass =
            classFilter
                ? classFilter.value
                : "all";

        const selectedStatus =
            statusFilter
                ? statusFilter.value
                : "all";

        const selectedPayment =
            paymentFilter
                ? paymentFilter.value
                : "all";


        let visibleStudents = 0;


        studentRows.forEach(row => {

            const name =
                row.dataset.name
                    .toLowerCase();

            const id =
                row.dataset.id
                    .toLowerCase();

            const studentClass =
                row.dataset.class;

            const studentStatus =
                row.dataset.status;

            const studentPayment =
                row.dataset.payment;


            const matchesSearch =
                name.includes(searchTerm) ||
                id.includes(searchTerm);


            const matchesClass =
                selectedClass === "all" ||
                studentClass === selectedClass;


            const matchesStatus =
                selectedStatus === "all" ||
                studentStatus === selectedStatus;


            const matchesPayment =
                selectedPayment === "all" ||
                studentPayment === selectedPayment;


            const shouldShow =
                matchesSearch &&
                matchesClass &&
                matchesStatus &&
                matchesPayment;


            if (shouldShow) {

                row.style.display = "";

                visibleStudents++;

            } else {

                row.style.display = "none";

            }

        });


        /* Show / hide no-results message */

        if (noStudents) {

            noStudents.style.display =
                visibleStudents === 0
                    ? "table-row"
                    : "none";

        }


        /* Update counter */

        if (studentCount) {

            if (visibleStudents === 0) {

                studentCount.textContent =
                    "No students found";

            } else {

                studentCount.textContent =
                    `Showing ${visibleStudents} of 42 students`;

            }

        }

    }



    /* =====================================
       SEARCH
    ====================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterStudents
        );

    }



    /* =====================================
       FILTERS
    ====================================== */

    if (classFilter) {

        classFilter.addEventListener(
            "change",
            filterStudents
        );

    }


    if (statusFilter) {

        statusFilter.addEventListener(
            "change",
            filterStudents
        );

    }


    if (paymentFilter) {

        paymentFilter.addEventListener(
            "change",
            filterStudents
        );

    }



    /* =====================================
       ADD STUDENT
    ====================================== */

    if (addStudentButton) {

        addStudentButton.addEventListener(
            "click",
            () => {

                /*
                    Temporary demo.

                    Later this should open:

                    add-student.html

                    or a proper modal form.
                */

                alert(
                    "Add Student\n\n" +
                    "The student registration form " +
                    "will be connected to the database later."
                );

            }
        );

    }



    /* =====================================
       STUDENT VIEW BUTTONS
    ====================================== */

    const viewButtons =
        document.querySelectorAll(
            ".view-button"
        );


    viewButtons.forEach(button => {

        button.addEventListener(
            "click",
            event => {

                /*
                    Prevent the click from triggering
                    anything else on the row.
                */

                event.stopPropagation();

            }
        );

    });



    /* =====================================
       STUDENT ROW HOVER / SELECTION
    ====================================== */

    studentRows.forEach(row => {

        row.addEventListener(
            "click",
            event => {

                /*
                    Don't interfere with the
                    actual View link.
                */

                if (
                    event.target.closest(
                        ".view-button"
                    )
                ) {
                    return;
                }


                const studentName =
                    row.dataset.name;

                const studentId =
                    row.dataset.id;


                console.log(
                    `Selected student: ${studentName} (${studentId})`
                );

            }
        );

    });



    /* =====================================
       PAGINATION DEMO
    ====================================== */

    const pageButtons =
        document.querySelectorAll(
            ".page-button:not(#previousPage):not(#nextPage)"
        );


    pageButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                pageButtons.forEach(btn => {

                    btn.classList.remove("active");

                });


                button.classList.add("active");


                /*
                    Temporary demo.

                    Real pagination will be handled
                    by the backend/database.
                */

                console.log(
                    "Selected page:",
                    button.textContent.trim()
                );

            }
        );

    });



    if (previousPage) {

        previousPage.addEventListener(
            "click",
            () => {

                if (
                    previousPage.classList.contains(
                        "disabled"
                    )
                ) {
                    return;
                }


                console.log(
                    "Previous page"
                );

            }
        );

    }



    if (nextPage) {

        nextPage.addEventListener(
            "click",
            () => {

                console.log(
                    "Next page"
                );

            }
        );

    }



    /* =====================================
       INITIAL PAGE LOAD ANIMATION
    ====================================== */

    const statCards =
        document.querySelectorAll(
            ".student-stat"
        );


    statCards.forEach((card, index) => {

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

        }, index * 80);

    });



    /* =====================================
       INITIALIZE
    ====================================== */

    filterStudents();


    console.log(
        "Mind Student Education - Students page loaded."
    );

});