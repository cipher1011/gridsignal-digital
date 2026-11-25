
/* =========================================
   GRIDSIGNAL DIGITAL
   Main JavaScript functionality
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Automatically update the copyright year
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Mobile navigation menu
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        // Close menu after selecting a navigation link
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            });
        });
    }

    // Select a maintenance plan and move to the contact section
    const planButtons = document.querySelectorAll(".choose-plan");
    const serviceSelect = document.getElementById("service");

    planButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedPlan = button.dataset.plan;

            if (serviceSelect && selectedPlan) {
                const matchingOption = Array.from(serviceSelect.options)
                    .find(function (option) {
                        return selectedPlan.startsWith(option.text);
                    });

                if (matchingOption) {
                    serviceSelect.value = matchingOption.value;
                } else if (selectedPlan.includes("Essential")) {
                    serviceSelect.value = "Essential Care";
                } else if (selectedPlan.includes("Business")) {
                    serviceSelect.value = "Business Care";
                } else if (selectedPlan.includes("Premium")) {
                    serviceSelect.value = "Premium Care";
                }
            }
        });
    });

    // Contact form: prepare an email in the visitor's email application
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const service = document.getElementById("service").value;
            const message = document.getElementById("message").value.trim();

            const subject = encodeURIComponent(
                "Website Enquiry - GridSignal Digital"
            );

            const body = encodeURIComponent(
                "Hello GridSignal Digital,\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n" +
                "Service required: " + service + "\n\n" +
                "Project details:\n" + message + "\n\n" +
                "Sent through the GridSignal Digital website."
            );

            const mailtoLink =
                "mailto:mbostergiven@gmail.com" +
                "?subject=" + subject +
                "&body=" + body;

            if (formMessage) {
                formMessage.textContent =
                    "Opening your email application. Please send the prepared email to complete your enquiry.";
            }

            window.location.href = mailtoLink;
        });
    }

});

