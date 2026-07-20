// =======================================
// STICKY NAVBAR
// =======================================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.style.background = "rgba(7,28,44,.96)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.25)";
    } else {
        navbar.style.background = "rgba(7,28,44,.85)";
        navbar.style.boxShadow = "none";
    }

});


// =======================================
// SCROLL REVEAL
// =======================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll("section").forEach(section => {

    section.classList.add("fade-up");
    observer.observe(section);

});


// =======================================
// SMOOTH SCROLL
// =======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// =======================================
// ACTIVE MENU
// =======================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (pageYOffset >= top) {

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


// =======================================
// HERO IMAGE PARALLAX
// =======================================

const heroImage = document.querySelector(".hero-image img");

window.addEventListener("scroll", () => {

    if (heroImage) {

        heroImage.style.transform =
            `translateY(${window.scrollY * 0.08}px)`;

    }

});


// =======================================
// BUTTON RIPPLE EFFECT
// =======================================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transition = ".3s";
        button.style.transform = "translateY(-3px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0)";

    });

});


// =======================================
// PAGE LOADER
// =======================================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});