const bookingForm = document.querySelector("#booking-form");
const formMessage = document.querySelector(".form-message");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(bookingForm).get("name");
  formMessage.textContent = `Thanks${name ? `, ${name}` : ""}. We will be in touch soon.`;
  bookingForm.reset();
});
