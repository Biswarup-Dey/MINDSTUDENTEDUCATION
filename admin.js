/* =========================================
   MIND STUDENT EDUCATION
   ADMIN DASHBOARD JAVASCRIPT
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

    const viewActivity =
        document.querySelector("#viewActivity");

    const quickActions =
        document.querySelectorAll(".quick-action");



    /* =====================================
       MOBILE SIDEBAR
    ====================================== */

    if (mobileMenu && sidebar) {

        mobileMenu.addEventListener("click", () => {

            sidebar.classList.toggle("open");

        });

    }



    /* =====================================
       CLOSE SIDEBAR WHEN CLICKING OUTSIDE
    ====================================== */

    document.addEventListener("click", event => {

        if (
            window.innerWidth > 900 ||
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
                    "• New Physics test completed\n" +
                    "• Student submitted a payment"
                );

            }
        );

    }



    /* =====================================
       VIEW ALL ACTIVITY
    ====================================== */

    if (viewActivity) {

        viewActivity.addEventListener(
            "click",
            () => {

                alert(
                    "Full activity management will be " +
                    "available when the backend is connected."
                );

            }
        );

    }



    /* =====================================
       STAT CARD ANIMATION
    ====================================== */

    const statCards =
        document.querySelectorAll(
            ".admin-stat-card"
        );


    statCards.forEach((card, index) => {

        card.style.opacity = "0";

        card.style.transform =
            "translateY(10px)";


        setTimeout(() => {

            card.style.transition =
                "opacity 0.4s ease, " +
                "transform 0.4s ease";

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";

        }, 80 + (index * 80));

    });



    /* =====================================
       DASHBOARD CARDS ANIMATION
    ====================================== */

    const dashboardCards =
        document.querySelectorAll(
            ".admin-card"
        );


    dashboardCards.forEach((card, index) => {

        card.style.opacity = "0";

        card.style.transform =
            "translateY(8px)";


        setTimeout(() => {

            card.style.transition =
                "opacity 0.45s ease, " +
                "transform 0.45s ease";

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";

        }, 300 + (index * 100));

    });



    /* =====================================
       PAYMENT PROGRESS ANIMATION
    ====================================== */

    const paymentProgress =
        document.querySelector(
            ".payment-progress div"
        );


    if (paymentProgress) {

        const targetWidth =
            paymentProgress.style.width;


        paymentProgress.style.width = "0";


        setTimeout(() => {

            paymentProgress.style.transition =
                "width 0.8s ease";

            paymentProgress.style.width =
                targetWidth;

        }, 500);

    }



    /* =====================================
       QUICK ACTIONS
    ====================================== */

    quickActions.forEach(action => {

        action.addEventListener(
            "mouseenter",
            () => {

                action.style.cursor =
                    "pointer";

            }
        );

    });



    /* =====================================
       CURRENT DATE
    ====================================== */

    const dateElement =
        document.querySelector(
            ".current-date strong"
        );


    if (dateElement) {

        /*
            For now the HTML contains demo data.

            Once the backend is connected,
            this can use the actual current date.
        */

        console.log(
            "Admin dashboard date:",
            dateElement.textContent.trim()
        );

    }



    /* =====================================
       STUDENT ROW INTERACTION
    ====================================== */

    const studentRows =
        document.querySelectorAll(
            ".student-row"
        );


    studentRows.forEach(row => {

        row.addEventListener(
            "click",
            () => {

                const studentName =
                    row.querySelector(
                        ".student-name strong"
                    )?.textContent.trim();


                if (!studentName) {
                    return;
                }


                console.log(
                    `Selected student: ${studentName}`
                );

                /*
                    Later this will open:

                    student-profile.html?id=...

                    and load the student's complete
                    academic + payment portfolio.
                */

            }
        );

    });



    /* =====================================
       UPCOMING TEST INTERACTION
    ====================================== */

    const upcomingTests =
        document.querySelectorAll(
            ".upcoming-test"
        );


    upcomingTests.forEach(test => {

        test.addEventListener(
            "click",
            () => {

                const testName =
                    test.querySelector(
                        ".test-info strong"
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
       ADMIN PROFILE
    ====================================== */

    const adminProfile =
        document.querySelector(
            ".admin-profile"
        );


    if (adminProfile) {

        adminProfile.addEventListener(
            "click",
            () => {

                /*
                    Temporary demo.

                    Later this can open an admin
                    profile dropdown.
                */

                console.log(
                    "Admin profile clicked."
                );

            }
        );

    }



    /* =====================================
       INITIALIZE
    ====================================== */

    console.log(
        "Mind Student Education Admin Dashboard loaded."
    );

});