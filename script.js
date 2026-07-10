const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const scrollTopBtn = document.getElementById("scrollTop");
const header = document.querySelector("header");

const menuBtn=document.querySelector(".menu-btn");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

menuBtn.innerHTML=navLinks.classList.contains("active")
?'<i class="fa-solid fa-xmark"></i>'
:'<i class="fa-solid fa-bars"></i>';

});

}

navItems.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 8px 25px rgba(0,0,0,0.08)";
    } else {
        header.style.boxShadow = "none";
    }

    if (window.scrollY > 500) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {
    threshold: 0.15
});

const elements = document.querySelectorAll(
    ".about-text, .detail-card, .timeline-item, .education-card, .skill-tag, .project-card, .resume-card, .contact-info, .contact-form"
);

elements.forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});