const detailsButton = document.querySelector("#details-button");
const details = document.querySelector("#details");
const interestForm = document.querySelector("#interest-form");
const nameInput = document.querySelector("#student-name");
const emailInput = document.querySelector("#email");
const eventSelect = document.querySelector("#event");
const messageParagraph = document.querySelector("#message");

function setDetailsVisibility(isVisible) {
    details.hidden = !isVisible;
    detailsButton.textContent = isVisible ? "Hide event details" : "Show event details";
    detailsButton.setAttribute("aria-expanded", String(isVisible));
}

detailsButton.addEventListener("click", () => {
    setDetailsVisibility(details.hidden);
});

interestForm.addEventListener("submit", (submitEvent) => {
    submitEvent.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const selectedEvent = eventSelect.value;

    if (!name || !email || !selectedEvent) {
        messageParagraph.textContent = "Please add your name and email, then choose an event.";
        return;
    }

    emailInput.value = email;
    if (!emailInput.validity.valid) {
        messageParagraph.textContent = "That email address doesn't look quite right. Please check it and try again.";
        return;
    }

    messageParagraph.textContent = `Thanks, ${name}! We're excited you're interested in ${selectedEvent}.`;
});
