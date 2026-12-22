// Saves contact-form messages into the Supabase database.
(function () {
  emailjs.init({
    publicKey: "ZVdBSkAvmghiIOxH_"
  });

  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusEl = document.getElementById("form-status");
  const submitBtn = form.querySelector("button[type='submit']");

  function showStatus(text, isError = false) {
    statusEl.textContent = text;
    statusEl.classList.toggle("error", isError);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      showStatus("Please fill all fields.", true);
      return;
    }

    submitBtn.disabled = true;
    showStatus("Sending...");

    try {
      await emailjs.send(
        "service_livr5dl",
        "template_e6c5jal",
        {
          name: name,
          email: email,
          message: message,
          reply_to: email
        }
      );

      form.reset();
      showStatus("Thank you! Your message has been sent.");

    } catch (error) {
      console.error("EmailJS Error:", error);
      showStatus("Message failed. Please try again.", true);

    } finally {
      submitBtn.disabled = false;
    }
  });
})();
