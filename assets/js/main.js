const whatsappForm = document.getElementById("whatsappForm");
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");
const siteHeader = document.querySelector(".site-header");
const navLinks = document.querySelectorAll(".nav a");

const syncNavAccessibility = () => {
  const isMobile = window.matchMedia("(max-width: 760px)").matches;
  const isOpen = siteHeader.classList.contains("nav-open");

  if (isMobile && !isOpen) {
    primaryNav.setAttribute("inert", "");
    primaryNav.setAttribute("aria-hidden", "true");
  } else {
    primaryNav.removeAttribute("inert");
    primaryNav.removeAttribute("aria-hidden");
  }
};

navToggle.addEventListener("click", () => {
  const isOpen = siteHeader.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  syncNavAccessibility();
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteHeader.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    syncNavAccessibility();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    siteHeader.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    syncNavAccessibility();
  }
});

window.addEventListener("resize", syncNavAccessibility);
syncNavAccessibility();

whatsappForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("visitorName").value.trim();
  const contact = document.getElementById("visitorContact").value.trim();
  const topic = document.getElementById("visitorTopic").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();

  const text = [
    "Hello Jyoti, I found your portfolio and would like to connect.",
    "",
    `Name: ${name}`,
    `Contact: ${contact}`,
    `Requirement: ${topic}`,
    `Message: ${message}`
  ].join("\n");

  window.open(`https://wa.me/919502043116?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});
