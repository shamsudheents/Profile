// Update these two values with your real contact details before publishing.
const PROFILE = {
  email: "ts.shamsudheen@gmail.com",       // Example: "you@example.com"
  linkedin: "https://www.linkedin.com/in/shamsudheen-t-s-2ab829235/"     // Example: "https://www.linkedin.com/in/your-profile/"
};

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const emailButton = document.querySelector('#contact-actions a[href^="mailto:"]');
const linkedinButton = document.getElementById("linkedin-link");
const hint = document.getElementById("contact-hint");
let configured = false;
if (PROFILE.email) {
  emailButton.href = `mailto:${PROFILE.email}`;
  configured = true;
} else {
  emailButton.addEventListener("click", e => { e.preventDefault(); hint.textContent = "Please add your email address in script.js to activate this link."; });
}
if (PROFILE.linkedin) {
  linkedinButton.href = PROFILE.linkedin;
  configured = true;
} else {
  linkedinButton.addEventListener("click", e => { e.preventDefault(); hint.textContent = "Please add your LinkedIn profile URL in script.js to activate this link."; });
}
if (configured) hint.textContent = "I'd be happy to connect and discuss opportunities.";

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".hero-copy, .hero-visual, .section-heading, .about-copy, .about-panel, .timeline-item, .skill-card, .project-card, .cert-card, .contact-wrap").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});
