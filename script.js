
$(document).ready(function () {

    // =====================================
    // 1. LIGHT / DARK MODE
    // =====================================

    $("#themeToggle").click(function () {

        $("body").toggleClass("light-mode");

        if ($("body").hasClass("light-mode")) {

            $(this).text("🌙 Dark Mode");
            $(this).attr("aria-pressed", "true");

        } else {

            $(this).text("☀️ Light Mode");
            $(this).attr("aria-pressed", "false");

        }

    });


    // =====================================
    // 2. PROJECT FILTERING
    // =====================================

    $(".filter-btn").click(function () {

        // Remove active class from all buttons
        $(".filter-btn").removeClass("active");

        // Activate selected button
        $(this).addClass("active");

        // Get selected category
        let category = $(this).attr("data-filter");

        // Hide all projects first
        $(".project-item").stop(true, true).fadeOut(200);

        // Show selected projects
        setTimeout(function () {

            if (category === "all") {

                $(".project-item").fadeIn(400);

            } else {

                $(".project-item").each(function () {

                    let projectCategory =
                        $(this).attr("data-category");

                    if (projectCategory === category) {

                        $(this).fadeIn(400);

                    }

                });

            }

        }, 200);

    });


    // =====================================
    // 3. CONTACT FORM VALIDATION
    // =====================================

    $("#contactForm").submit(function (event) {

        // Prevent page refresh
        event.preventDefault();

        // Get input values
        let name = $("#fullName").val().trim();
        let email = $("#email").val().trim();
        let subject = $("#subject").val().trim();
        let message = $("#message").val().trim();

        // Reset previous errors
        $(".error-message").text("");
        $("#formSuccess").text("");

        let isValid = true;


        // Validate Full Name
        if (name.length < 2) {

            $("#nameError").text(
                "Please enter your full name."
            );

            isValid = false;

        }


        // Validate Email
        let emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            $("#emailError").text(
                "Please enter a valid email address."
            );

            isValid = false;

        }


        // Validate Subject
        if (subject.length < 3) {

            $("#subjectError").text(
                "Subject must contain at least 3 characters."
            );

            isValid = false;

        }


        // Validate Message
        if (message.length < 10) {

            $("#messageError").text(
                "Message must contain at least 10 characters."
            );

            isValid = false;

        }


        // If all fields are valid
        if (isValid) {

            $("#formSuccess").text(
                "Your form has been validated successfully!"
            );

            // Clear form fields
            $("#contactForm")[0].reset();

        }

    });


    // =====================================
    // 4. CLEAR ERRORS WHILE TYPING
    // =====================================

    $("#fullName").on("input", function () {
        $("#nameError").text("");
    });

    $("#email").on("input", function () {
        $("#emailError").text("");
    });

    $("#subject").on("input", function () {
        $("#subjectError").text("");
    });

    $("#message").on("input", function () {
        $("#messageError").text("");
    });


});
