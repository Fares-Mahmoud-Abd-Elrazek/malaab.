const links = document.querySelectorAll(".nav-link");
const sections = Array.from(links, link =>
    document.querySelector(link.getAttribute("href"))
).filter(Boolean);

function updateActiveLink() {
    const activationPoint = window.innerHeight * 0.3;
    let activeSection = sections[0];

    sections.forEach(section => {
        if (section.getBoundingClientRect().top <= activationPoint) {
            activeSection = section;
        }
    });

    links.forEach(link => {
        const isActive = link.getAttribute("href") === `#${activeSection.id}`;
        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("resize", updateActiveLink);
updateActiveLink();

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.2
});

reveals.forEach(item => {
    observer.observe(item);
});







emailjs.init("Qy3d9M2ojpUlBbZy1");

const contactForm = document.getElementById("contactForm");
const messageSentToast = new bootstrap.Toast(document.getElementById("messageSentToast"));

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const templateParams = {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        message: document.getElementById("message").value,
    };

    emailjs.send(
            "service_69izi9q",
            "template_8v182cl",
            templateParams
        )
        .then(function() {
            messageSentToast.show();
            contactForm.reset();
        })
        .catch(function(error) {
            console.error(error);
            alert("Failed to send message.");
        });
});