/* =========================================
   MIND STUDENT EDUCATION
   REGISTRATION JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================
       ELEMENTS
    ====================================== */

    const form =
        document.querySelector("#registerForm");

    const passwordInput =
        document.querySelector("#password");

    const confirmPasswordInput =
        document.querySelector("#confirm-password");

    const passwordToggle =
        document.querySelector("#passwordToggle");

    const confirmPasswordToggle =
        document.querySelector("#confirmPasswordToggle");

    const terms =
        document.querySelector("#terms");



    /* =====================================
       PASSWORD SHOW / HIDE
    ====================================== */

    function setupPasswordToggle(input, button) {

        if (!input || !button) {
            return;
        }

        button.addEventListener("click", () => {

            if (input.type === "password") {

                input.type = "text";

                button.textContent = "Hide";

            } else {

                input.type = "password";

                button.textContent = "Show";

            }

        });

    }


    setupPasswordToggle(
        passwordInput,
        passwordToggle
    );


    setupPasswordToggle(
        confirmPasswordInput,
        confirmPasswordToggle
    );



    /* =====================================
       PASSWORD MATCHING
    ====================================== */

    function checkPasswords() {

        if (
            confirmPasswordInput.value &&
            passwordInput.value !==
            confirmPasswordInput.value
        ) {

            confirmPasswordInput.setCustomValidity(
                "Passwords do not match."
            );

        } else {

            confirmPasswordInput.setCustomValidity("");

        }

    }


    passwordInput.addEventListener(
        "input",
        checkPasswords
    );


    confirmPasswordInput.addEventListener(
        "input",
        checkPasswords
    );



    /* =====================================
       FORM SUBMISSION
    ====================================== */

    if (form) {

        form.addEventListener("submit", (event) => {

            event.preventDefault();


            /* -----------------------------
               Get values
            ----------------------------- */

            const fullName =
                document
                    .querySelector("#full-name")
                    .value
                    .trim();


            const email =
                document
                    .querySelector("#email")
                    .value
                    .trim();


            const phone =
                document
                    .querySelector("#phone")
                    .value
                    .trim();


            const studentClass =
                document
                    .querySelector("#class")
                    .value;


            const password =
                passwordInput.value;


            const confirmPassword =
                confirmPasswordInput.value;



            /* -----------------------------
               Basic validation
            ----------------------------- */

            if (!fullName) {

                alert(
                    "Please enter your full name."
                );

                document
                    .querySelector("#full-name")
                    .focus();

                return;
            }


            if (!email) {

                alert(
                    "Please enter your email address."
                );

                document
                    .querySelector("#email")
                    .focus();

                return;
            }


            if (!phone) {

                alert(
                    "Please enter your phone number."
                );

                document
                    .querySelector("#phone")
                    .focus();

                return;
            }


            if (!studentClass) {

                alert(
                    "Please select your class."
                );

                document
                    .querySelector("#class")
                    .focus();

                return;
            }


            if (password.length < 6) {

                alert(
                    "Password must contain at least 6 characters."
                );

                passwordInput.focus();

                return;
            }


            if (password !== confirmPassword) {

                alert(
                    "Passwords do not match."
                );

                confirmPasswordInput.focus();

                return;
            }


            if (!terms.checked) {

                alert(
                    "Please agree to the terms and conditions."
                );

                terms.focus();

                return;
            }



            /* =================================
               TEMPORARY REGISTRATION DATA
            ================================== */

            const studentData = {

                fullName: fullName,

                email: email,

                phone: phone,

                class: studentClass

            };


            console.log(
                "Registration data:",
                studentData
            );


            /*
                REAL BACKEND WILL BE CONNECTED HERE.

                The future flow will be:

                Registration
                    ↓
                Pending approval
                    ↓
                Payment / verification
                    ↓
                Admin approval
                    ↓
                Student ID generated
                    ↓
                Student portal access
            */


            alert(
                "Registration form submitted!\n\n" +
                "Your account system is not connected yet. " +
                "Backend integration will be added later."
            );

        });

    }

});