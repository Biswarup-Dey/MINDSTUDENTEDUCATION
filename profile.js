/* =========================================
   MIND STUDENT EDUCATION
   PROFILE JAVASCRIPT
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

    const profileForm =
        document.querySelector("#profileForm");

    const cancelButton =
        document.querySelector("#cancelButton");

    const changePhotoButton =
        document.querySelector("#changePhotoButton");

    const changePasswordButton =
        document.querySelector("#changePasswordButton");

    const logoutButton =
        document.querySelector("#logoutButton");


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
       CLOSE SIDEBAR OUTSIDE
    ====================================== */

    document.addEventListener("click", event => {

        if (
            window.innerWidth > 850 ||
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


        if (
            !insideSidebar &&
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
       SAVE PROFILE
    ====================================== */

    if (profileForm) {

        profileForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const name =
                    document
                        .querySelector("#fullName")
                        ?.value
                        .trim();

                const email =
                    document
                        .querySelector("#email")
                        ?.value
                        .trim();

                const phone =
                    document
                        .querySelector("#phone")
                        ?.value
                        .trim();


                if (!name || !email || !phone) {

                    alert(
                        "Please fill in all editable fields."
                    );

                    return;

                }


                /*
                    TEMPORARY DEMO

                    Later this information will be
                    saved to the backend/database.
                */

                alert(
                    "Profile updated successfully!"
                );


                /* Update visible name */

                const heroName =
                    document.querySelector(
                        ".profile-hero-info h2"
                    );

                const topbarName =
                    document.querySelector(
                        ".student-info strong"
                    );


                if (heroName) {
                    heroName.textContent = name;
                }


                if (topbarName) {
                    topbarName.textContent = name;
                }


                /* Update avatar */

                const firstLetter =
                    name.charAt(0).toUpperCase();


                const largeAvatar =
                    document.querySelector(
                        ".profile-avatar-large"
                    );

                const smallAvatar =
                    document.querySelector(
                        ".student-avatar"
                    );


                if (largeAvatar) {
                    largeAvatar.textContent = firstLetter;
                }


                if (smallAvatar) {
                    smallAvatar.textContent = firstLetter;
                }

            }
        );

    }


    /* =====================================
       CANCEL CHANGES
    ====================================== */

    if (cancelButton) {

        cancelButton.addEventListener(
            "click",
            () => {

                const confirmed =
                    confirm(
                        "Discard your changes?"
                    );


                if (confirmed && profileForm) {

                    profileForm.reset();

                }

            }
        );

    }


    /* =====================================
       CHANGE PHOTO
    ====================================== */

    if (changePhotoButton) {

        changePhotoButton.addEventListener(
            "click",
            () => {

                /*
                    Temporary demo behaviour.

                    Later we can create an actual
                    image upload system.
                */

                const input =
                    document.createElement("input");


                input.type = "file";

                input.accept =
                    "image/png,image/jpeg,image/webp";


                input.addEventListener(
                    "change",
                    event => {

                        const file =
                            event.target.files[0];


                        if (!file) {
                            return;
                        }


                        if (
                            !file.type.startsWith("image/")
                        ) {

                            alert(
                                "Please select a valid image."
                            );

                            return;

                        }


                        const imageURL =
                            URL.createObjectURL(file);


                        /*
                            In the real application,
                            this image will be uploaded
                            to the server.
                        */

                        const largeAvatar =
                            document.querySelector(
                                ".profile-avatar-large"
                            );


                        if (largeAvatar) {

                            largeAvatar.style.backgroundImage =
                                `url("${imageURL}")`;

                            largeAvatar.style.backgroundSize =
                                "cover";

                            largeAvatar.style.backgroundPosition =
                                "center";

                            largeAvatar.style.color =
                                "transparent";

                        }


                        alert(
                            "Profile photo updated for this demo."
                        );

                    }
                );


                input.click();

            }
        );

    }


    /* =====================================
       CHANGE PASSWORD
    ====================================== */

    if (changePasswordButton) {

        changePasswordButton.addEventListener(
            "click",
            () => {

                /*
                    Temporary demo.

                    Later this should open a proper
                    password-change modal/page.
                */

                alert(
                    "Password change will be connected " +
                    "to the account security system later."
                );

            }
        );

    }


    /* =====================================
       LOGOUT
    ====================================== */

    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            () => {

                const confirmed =
                    confirm(
                        "Are you sure you want to logout?"
                    );


                if (!confirmed) {
                    return;
                }


                /*
                    For the current static demo,
                    return to the login page.
                */

                window.location.href =
                    "login.html";

            }
        );

    }


    /* =====================================
       INITIALIZE
    ====================================== */

    console.log(
        "Mind Student Education Profile loaded."
    );

});