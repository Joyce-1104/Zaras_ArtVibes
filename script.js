const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    // DARK NAVBAR ON SCROLL
    if (window.scrollY > 60) {
        navbar.classList.add("navbar-scrolled");
    } else {
        navbar.classList.remove("navbar-scrolled");
    }

    // ACTIVE SECTION DETECTION
    let current = "";
    const viewportMiddle = window.scrollY + window.innerHeight / 2;

    document.querySelectorAll("section").forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.clientHeight;

        if (viewportMiddle >= sectionTop && viewportMiddle <= sectionBottom) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

function slideLeft() {
    slider.scrollBy({
        left: -400,
        behavior: "smooth"
    });
}

function slideRight() {
    slider.scrollBy({
        left: 400,
        behavior: "smooth"
    });
}
function openModal() {
    document.getElementById("contactModal").classList.remove("hidden");
    document.getElementById("contactModal").classList.add("flex");
}

function closeModal() {
    document.getElementById("contactModal").classList.remove("flex");
    document.getElementById("contactModal").classList.add("hidden");
}
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm("service_sv08og9", "template_ybb9t4c", this)
    .then(function() {
        closeModal();
document.getElementById("contactForm").reset();
showSuccess();

    }, function(error) {
        console.log(error);
        alert("Failed to send.");
    });
});



function showSuccess() {
    document.getElementById("successPopup").classList.remove("hidden");
    document.getElementById("successPopup").classList.add("flex");
}

function closeSuccess() {
    document.getElementById("successPopup").classList.remove("flex");
    document.getElementById("successPopup").classList.add("hidden");
}
const images = [
    "art1.webp",
    "art2.webp",
    "art3.webp",
    "art4.webp",
    "art5.webp",
    "art6.webp",
    "art7.webp",
    "art8.webp",
    "art9.webp",
    "art10.webp",
    "art11.webp",
    "art12.webp",
    "art13.webp",
    "art14.webp",
    "art15.webp",
    "art16.webp",
    "art17.webp",
    "art18.webp",
    "art19.webp",
    "art20.webp",
    "art21.webp",
    "art22.webp",
    "art23.webp",
    "art24.webp",
    "art25.webp",
    "art26.webp",
    "art27.webp",
    "art28.webp",
    "art29.webp",
];

const slider = document.getElementById("slider");

images.forEach(img => {

    const card = document.createElement("div");
    card.className = "w-[180px] md:w-[200px] flex-shrink-0";

    card.innerHTML = `
        <div class="bg-white p-3 rounded-2xl shadow-md hover:shadow-lg transition duration-300">
            <div class="aspect-square overflow-hidden rounded-xl">
                <img src="images/${img}"
                     class="w-full h-full object-cover brightness-105 contrast-105 transition duration-500 hover:scale-105"
                     loading="lazy">
            </div>
        </div>
    `;

    slider.appendChild(card);
});
