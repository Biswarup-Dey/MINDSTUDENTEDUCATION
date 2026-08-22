/* =========================================
   MIND STUDENT EDUCATION
   LOGIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       ELEMENTS
    ====================================== */

    const loginForm = document.querySelector(".login-form");

    const passwordInput = document.querySelector("#password");

    const passwordToggle = document.querySelector(".password-toggle");



    /* =====================================
       SHOW / HIDE PASSWORD
    ====================================== */

    if (passwordToggle && passwordInput) {

        passwordToggle.addEventListener("click", () => {

            if (passwordInput.type === "password") {

                passwordInput.type = "text";

                passwordToggle.textContent = "Hide";

                passwordToggle.setAttribute(
                    "aria-label",
                    "Hide password"
                );

            } else {

                passwordInput.type = "password";

                passwordToggle.textContent = "Show";

                passwordToggle.setAttribute(
                    "aria-label",
                    "Show password"
                );

            }

        });

    }



    /* =====================================
       LOGIN FORM
    ====================================== */

    if (loginForm) {

        loginForm.addEventListener("submit", (event) => {

            event.preventDefault();


            const studentId =
                document.querySelector("#student-id").value.trim();

            const password =
                passwordInput.value.trim();


            /* Basic validation */

            if (!studentId) {

                alert("Please enter your Student ID.");

                document.querySelector("#student-id").focus();

                return;
            }


            if (!password) {

                alert("Please enter your password.");

                passwordInput.focus();

                return;
            }


            /*
                TEMPORARY LOGIN

                This is only for the frontend prototype.

                Later this section will send the
                Student ID + password to our backend.
            */

            console.log("Login attempt:", {
                studentId: studentId
            });


            alert(
                "Login system is not connected yet.\n\n" +
                "The frontend is ready — we'll connect " +
                "the real student accounts later."
            );

        });

    }

});