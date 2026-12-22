// Saves contact-form messages into the Supabase database.
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return; // Only runs on the contact page.

  const statusEl = document.getElementById("form-status");
  const submitBtn = form.querySelector("button[type='submit']");

  function showStatus(text, isError) {
    statusEl.textContent = text;
    statusEl.classList.toggle("error", Boolean(isError));
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      showStatus("Please fill in your name, email, and message.", true);
      return;
    }

    submitBtn.disabled = true;
    showStatus("Sending...");

    try {
      const response = await fetch(
        SUPABASE_URL + "/rest/v1/contact_messages",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_ANON_KEY,
            Authorization: "Bearer " + SUPABASE_ANON_KEY,
            Prefer: "return=minimal",
          },
          body: JSON.stringify({ name, email, message }),
        }
      );

      if (!response.ok) {
        throw new Error("Request failed with status " + response.status);
      }

      form.reset();
      showStatus("Thank you! Your message has been sent.", false);
    } catch (err) {
      showStatus(
        "Sorry, something went wrong while sending. Please try again or email me directly.",
        true
      );
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
