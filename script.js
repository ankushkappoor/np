emailjs.init({
    publicKey: "YOUR_PUBLIC_KEY"
});

document.getElementById("contact-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        this
    )
    .then(() => {
        alert("Message sent successfully!");
        this.reset();
    })
    .catch((error) => {
        alert("Message could not be sent!");
        console.log(error);
    });

});
