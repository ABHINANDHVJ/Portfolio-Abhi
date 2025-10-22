// Scroll reveal animation
document.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const trigger = window.scrollY + window.innerHeight * 0.85;

  sections.forEach((sec) => {
    if (trigger > sec.offsetTop) {
      sec.classList.add("visible");
    }
  });
});

// Smooth scroll to sections (optional for future nav links)
document.querySelectorAll("a[href^='#']").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});
