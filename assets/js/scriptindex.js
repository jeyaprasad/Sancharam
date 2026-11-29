// Destination Information for Slideshow
const destinations = [
    { name: "Gangaikonda Cholapuram • Ariyalur", district: "Ariyalur" },
    { name: "Hogenakkal Waterfalls • Dharmapuri", district: "Dharmapuri" },
    { name: "Kolli Hills • 70 Hairpin Bends", district: "Namakkal" },
    { name: "Ooty & Nilgiri Mountains • Nilgiris", district: "Nilgiris" },
    { name: "Thiruchendur Murugan Kovil • Seaside Shrine", district: "Thoothukudi" },
    { name: "Velankanni Basilica • Nagapattinam", district: "Nagapattinam" }
];

let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slide-dots .dot');
const locationText = document.getElementById('slideLocationText');
const locationBadge = document.getElementById('liveLocationBadge');

let slideshowTimer = null;

function renderSlide(index) {
    slides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.add('active');
            slide.style.opacity = "1";
        } else {
            slide.classList.remove('active');
            slide.style.opacity = "0";
        }
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });

    if (locationText && destinations[index]) {
        if (locationBadge) locationBadge.style.opacity = "0.4";
        setTimeout(() => {
            locationText.innerHTML = destinations[index].name;
            if (locationBadge) locationBadge.style.opacity = "1";
        }, 300);
    }
}

function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    renderSlide(slideIndex);
}

function startSlideshow() {
    if (slideshowTimer) clearInterval(slideshowTimer);
    slideshowTimer = setInterval(nextSlide, 5000);
}

function jumpToSlide(index) {
    slideIndex = index;
    renderSlide(slideIndex);
    startSlideshow(); // reset timer
}

// Initialize on page load
if (slides.length > 0) {
    renderSlide(0);
    startSlideshow();
}
