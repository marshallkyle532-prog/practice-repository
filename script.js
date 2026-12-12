const detailsButton = document.querySelector("#details-button");
const details = document.querySelector("#details");
const interestForm = document.querySelector("#interest-form");
const nameInput = document.querySelector("#student-name");
const emailInput = document.querySelector("#email");
const eventSelect = document.querySelector("#event");
const messageParagraph = document.querySelector("#message");

detailsButton.addEventListener("click", function() {
    if (details.hidden) {
        details.hidden = false;
        detailsButton.textContent = "Hide event details";
        detailsButton.setAttribute("aria-expanded", "true");
    } else {
        details.hidden = true;
        detailsButton.textContent = "Show event details";
        detailsButton.setAttribute("aria-expanded", "false");
    }
});

interestForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const selectedEvent = eventSelect.value;

    if (!name || !email || !selectedEvent) {
        messageParagraph.textContent = "Please enter your name and email and choose an event.";
        return;
    }

    emailInput.value = email;
    if (!emailInput.validity.valid) {
        messageParagraph.textContent = "Please enter a valid email address.";
        return;
    }

    messageParagraph.textContent = `Thanks, ${name}! You expressed interest in ${selectedEvent}.`;
});
