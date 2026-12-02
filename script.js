// Enter workshop owner's WhatsApp number
const OWNER_WHATSAPP = "7355304094";


// Select package from pricing cards

function selectPackage(packageName) {

    document.getElementById("package").value = packageName;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

}


// Booking form submission

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const model = document.getElementById("model").value;
    const packageName = document.getElementById("package").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const problem = document.getElementById("problem").value;
    const address = document.getElementById("address").value;

    const bookingId = "MF" + Date.now();

    const whatsappMessage = `
*NEW MOTOFIX WORKSHOP BOOKING*

Booking ID: ${bookingId}

Customer Name: ${name}
Mobile Number: ${phone}

Bike Model: ${model}

Service Package: ${packageName}

Booking Date: ${date}
Booking Time: ${time}

Bike Problem:
${problem}

Customer Address:
${address}

Thank you for choosing MotoFix!
`;

    const whatsappURL =
        "https://wa.me/" + OWNER_WHATSAPP +
        "?text=" + encodeURIComponent(whatsappMessage);

    document.getElementById("message").textContent =
        "Booking details are ready! Press SEND in WhatsApp to confirm.";

    window.open(whatsappURL, "_blank");

});