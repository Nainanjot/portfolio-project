document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");

    if (!form) {
        return;
    }

    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorMessage = document.getElementById(`${fieldId}-error`);

        field.setAttribute("aria-invalid", "true");
        errorMessage.textContent = message;
    }

    function clearError(fieldId) {
        const field = document.getElementById(fieldId);
        const errorMessage = document.getElementById(`${fieldId}-error`);

        field.removeAttribute("aria-invalid");
        errorMessage.textContent = "";
    }

    function isValidEmail(email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let isFormValid = true;

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subject = form.subject.value.trim();
        const message = form.message.value.trim();

        const fieldIds = ["name", "email", "subject", "message"];

        fieldIds.forEach(clearError);

        if (!name) {
            showError("name", "Please enter your name.");
            isFormValid = false;
        }

        if (!isValidEmail(email)) {
            showError("email", "Please enter a valid email address.");
            isFormValid = false;
        }

        if (!subject) {
            showError("subject", "Please add a subject.");
            isFormValid = false;
        }

        if (message.length < 20) {
            showError("message", "Please write at least 20 characters.");
            isFormValid = false;
        }

        if (isFormValid) {
            form.innerHTML = `
                <div class="success" role="status">
                    <h2>Thanks for reaching out!</h2>
                    <p>
                        Your message passed validation.
                        This demo does not send data to a server.
                    </p>
                </div>
            `;
        }
    });

    // Remove an error as soon as the visitor starts correcting the field.
    ["name", "email", "subject", "message"].forEach((fieldId) => {
        const field = document.getElementById(fieldId);

        field.addEventListener("input", () => {
            clearError(fieldId);
        });
    });
});
