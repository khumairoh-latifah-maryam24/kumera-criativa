
console.log("Welcome to KUMÉRA CRIATIVA!");

/* =================================
   PRICING POPUP INTERACTION
================================= */

const pricingModal = document.getElementById("pricingModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalImage = document.getElementById("modalImage");

// Data setiap layanan
const serviceDetails = [
    {
        title: "Social Media Design",
        price: "Starting from Rp25.000",
        description: "Creative visuals to make your social media stand out and connect with your audience.",
        inspiration: "Feed • Story • Carousel"
    },
    {
        title: "Poster & Flyer",
        price: "Starting from Rp35.000",
        description: "Eye-catching designs for promotions, events, campaigns, and announcements.",
        inspiration: "Promotional • Event • Campaign"
    },
    {
        title: "Logo & Branding",
        price: "Starting from Rp100.000",
        description: "Build your brand identity with a memorable logo and cohesive visual direction.",
        inspiration: "Logo • Brand Identity • Visual"
    },
    {
        title: "Invitation Design",
        price: "Starting from Rp40.000",
        description: "Beautiful and personal invitations for your special moments and celebrations.",
        inspiration: "Wedding • Birthday • Special Event"
    },
    {
        title: "Brochure & Banner",
        price: "Starting from Rp50.000",
        description: "Informative and attractive layouts to present your business, products, or events.",
        inspiration: "Brochure • Banner • Business"
    },
    {
        title: "Presentation Design",
        price: "Starting from Rp10.000 / slide",
        description: "Turn your information into clear, engaging, and professional presentation slides.",
        inspiration: "Business • Academic • Creative"
    }
];

let currentService = null;
// Ambil enam kartu dari Pricing
const pricingCards = document.querySelectorAll(".pricing-grid > *");

// Klik kartu untuk membuka popup
pricingCards.forEach((card, index) => {
    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
        const service = serviceDetails[index];

        if (!service) return;
        currentService = service;

        modalTitle.innerHTML = `${service.title} <span>Details.</span>`;
        modalDescription.textContent =
            `${service.price} — ${service.description}`;
        modalImage.textContent = service.inspiration;

        pricingModal.classList.add("show");
        document.body.style.overflow = "hidden";
    });
});

// Fungsi menutup popup
function hidePricingModal() {
    pricingModal.classList.remove("show");
    document.body.style.overflow = "";
}

closeModal.addEventListener("click", hidePricingModal);

// Klik area luar popup
pricingModal.addEventListener("click", (event) => {
    if (event.target === pricingModal) {
        hidePricingModal();
    }
});

// Tutup dengan tombol Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        hidePricingModal();
    }
});

// PRESET COLOR PALETTE
const colorOptions = document.querySelectorAll(".color-option");
const selectedPalette = document.getElementById("selectedPalette");

colorOptions.forEach((option) => {
    option.addEventListener("click", () => {
        colorOptions.forEach((item) => {
            item.classList.remove("selected");
        });

        option.classList.add("selected");

        selectedPalette.textContent =
            "Selected palette: " + option.dataset.palette;
    });
});

// CUSTOM COLOR PALETTE
const customColors = document.querySelectorAll(".custom-color");
const customPreview = document.getElementById("customPalettePreview");

function updateCustomPalette() {
    customPreview.innerHTML = "";

    customColors.forEach((input) => {
        const color = document.createElement("span");
        color.style.backgroundColor = input.value;
        customPreview.appendChild(color);
    });
}

customColors.forEach((input) => {
    input.addEventListener("input", () => {
        colorOptions.forEach((option) => {
            option.classList.remove("selected");
        });

        const colors = Array.from(customColors)
            .map((input) => input.value.toUpperCase());

        selectedPalette.textContent =
            "Your custom palette: " + colors.join(" • ");

        updateCustomPalette();
    });
});

updateCustomPalette();

/* =================================
   CONTINUE TO ORDER
================================= */

const continueButton = document.getElementById("continueToOrder");

continueButton.addEventListener("click", () => {

    if (!currentService) return;

    // Ambil pilihan dari popup
    const palette = document.getElementById("selectedPalette").textContent;
    const size = document.getElementById("designSize").value;
    const quantity = document.getElementById("modalQuantity").value;
    const brief = document.getElementById("modalBrief").value;

    // Masukkan pilihan ke Order Form
    document.getElementById("orderService").value = currentService.title;
    document.getElementById("orderSize").value = size;
    document.getElementById("orderQuantity").value = quantity;
    document.getElementById("orderBrief").value = brief;

    // Update Order Summary
    document.getElementById("summaryService").textContent = currentService.title;
    document.getElementById("summaryPalette").textContent = palette;
    document.getElementById("summarySize").textContent = size || "Not selected yet";
    document.getElementById("summaryQuantity").textContent = quantity;

    // Tutup popup
    hidePricingModal();

    // Scroll menuju Order Section
    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });

});

/* =================================
   SUBMIT ORDER TO WHATSAPP
================================= */

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Nomor WhatsApp admin
    const adminNumber = "6283140469241";

    // Ambil data customer
    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const service = document.getElementById("orderService").value;
    const size = document.getElementById("orderSize").value;
    const quantity = document.getElementById("orderQuantity").value;
    const deadline = document.getElementById("orderDeadline").value;
    const brief = document.getElementById("orderBrief").value;
    const notes = document.getElementById("orderNotes").value;
    const palette = document.getElementById("summaryPalette").textContent;

    // Susun pesan WhatsApp
    const message = `
Hi KUMÉRA CRIATIVA! ♡

I'd like to place a design order.

PERSONAL DETAILS
Name: ${name}
WhatsApp: ${phone}

PROJECT DETAILS
Service: ${service}
Size: ${size}
Quantity: ${quantity}
Deadline: ${deadline}
Color Palette: ${palette}

DESIGN BRIEF
${brief}

ADDITIONAL NOTES
${notes || "None"}

Could you please provide the final quotation and payment details?

Thank you! ♡
    `;

    // Buka WhatsApp
    const whatsappURL =
        "https://wa.me/" + adminNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
    alert("Your order details are ready! Please continue the conversation on WhatsApp to confirm your order. ♡");
});

/* =================================
   DESIGN REFERENCE LIVE PREVIEW
================================= */

const referenceInput = document.getElementById("orderReference");
const referencePreview = document.getElementById("referencePreview");

referenceInput.addEventListener("change", function() {

    const file = this.files[0];

    referencePreview.innerHTML = "";

    if (!file) return;

    const fileName = document.createElement("p");
    fileName.className = "reference-file-name";
    fileName.textContent = "♡ " + file.name;

    if (file.type.startsWith("image/")) {

        const image = document.createElement("img");
        image.src = URL.createObjectURL(file);

        referencePreview.appendChild(image);

    } else if (file.type === "application/pdf") {

        const pdfMessage = document.createElement("p");
        pdfMessage.textContent = "📄 PDF reference selected";

        referencePreview.appendChild(pdfMessage);

    } else {

        referencePreview.textContent = "Unsupported file type.";
        return;
    }

    referencePreview.appendChild(fileName);

});
document.getElementById("orderNowButton").addEventListener("click", function() {
    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });
});
document.getElementById("exploreServicesButton").addEventListener("click", function() {
    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });
});
