const FEES = [
    { group: "Babies",          registration: 1400, monthly: 600 },
    { group: "Toddlers",        registration: 1350, monthly: 500 },
    { group: "Ages 3 - 6 years", registration: 1200, monthly: 450 },
];

const PHOTOS = [
    { file: "photos/1.jpg", alt: "Our teachers together under the colourful umbrella" },
    { file: "photos/2.jpg", alt: "The Itumeleng Carly's teaching team in uniform", focus: "center" },
    { file: "photos/3.jpg", alt: "Children on an outing in front of a painted mural" },
    { file: "photos/4.jpg", alt: "Grade R graduation on stage" },
    { file: "photos/5.jpg", alt: "Red day at the playground" },
    { file: "photos/6.jpg", alt: "Trophies at our year-end awards" },
];

const WHATSAPP_NUMBER = "27788367889";
const WHATSAPP_MESSAGE = "Hello Itumeleng Carly's, I would like to enquire about registering my child for 2027.";

const GATE = { lat: -26.589488, lng: 27.846359 };

const rand = new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
});

function buildFeesTable() {
    const table = document.getElementById("fees-table");

    const headRow = table.createTHead().insertRow();
    for (const title of ["Age group", "Registration", "Monthly fee"]) {
        const th = document.createElement("th");
        th.textContent = title;
        headRow.appendChild(th);
    }

    const body = table.createTBody();
    for (const fee of FEES) {
        const row = body.insertRow();
        row.insertCell().textContent = fee.group;
        row.insertCell().textContent = rand.format(fee.registration);
        row.insertCell().textContent = rand.format(fee.monthly);
    }
}

function buildGallery() {
    const grid = document.getElementById("gallery-grid");
    if (PHOTOS.length === 0) {
        grid.textContent = "Photos coming soon.";
        return;
    }
    for (const photo of PHOTOS) {
        const img = document.createElement("img");
        img.src = photo.file;
        img.alt = photo.alt;
        img.loading = "lazy";
        if (photo.focus) img.style.objectPosition = photo.focus;
        grid.appendChild(img);
    }
}

function setUpWhatsApp() {
    const link = document.getElementById("whatsapp-btn");
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    link.target = "_blank";
    link.rel = "noopener";
}

function setUpDirections() {
    if (!GATE) return;
    const link = document.getElementById("directions-btn");
    link.href = `https://www.google.com/maps/dir/?api=1&destination=${GATE.lat},${GATE.lng}`;
}

buildFeesTable();
buildGallery();
setUpWhatsApp();
setUpDirections();
document.getElementById("year-now").textContent = new Date().getFullYear();