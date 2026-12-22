emailjs.init({
    publicKey: "ZVdBSkAvmghiIOxH_"
});

document.getElementById("contact-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    emailjs.sendForm(
        "service_livr5dl",
        "template_e6c5jal",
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
