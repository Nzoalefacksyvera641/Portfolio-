
document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault(); 

  
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();


    let phoneNumber = "682314052"; 

    
    let whatsappMessage = `Hello, my name is ${name}.\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`;

   
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`, "_blank");

    
    document.getElementById("contact-form").reset();
});
