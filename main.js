// Shared JavaScript for all pages.

// Mobile menu: open/close the links when the hamburger is tapped.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

// Show the current year in the footer automatically.
const yearSpans = document.querySelectorAll(".year");
const currentYear = new Date().getFullYear();
yearSpans.forEach((span) => {
  span.textContent = currentYear;
});

// Gentle scroll-in animation for elements marked with class="reveal".
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  // Fallback for very old browsers: show everything immediately.
  revealItems.forEach((item) => item.classList.add("visible"));
}
