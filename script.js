document.addEventListener("DOMContentLoaded", () => {
  // --- 2. Scroll Reveal Animation (Intersection Observer) ---
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Optional: Unobserve to animate only once
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15, // Trigger when 15% of element is visible
      rootMargin: "0px 0px -50px 0px", // Offset slightly to trigger later
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // --- 3. Smooth Scrolling (Simple fallback/compatibility) ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        // Smooth scroll behavior via CSS usually works, but this ensures it
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Account for fixed nav
          behavior: "smooth",
        });
      }
    });
  });
});
