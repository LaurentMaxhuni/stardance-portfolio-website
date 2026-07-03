document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Starfield Animation (Canvas) ---
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");

  let width, height;
  let stars = [];
  const numStars = 150;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }

  class Star {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2;
      this.speedX = (Math.random() - 0.5) * 0.2; // Very slow drift
      this.speedY = (Math.random() - 0.5) * 0.2;
      this.alpha = Math.random();
      this.blinkSpeed = 0.01 + Math.random() * 0.02;
    }

    update() {
      // Drift slowly
      this.x += this.speedX;
      this.y += this.speedY;

      // Twinkle
      this.alpha += this.blinkSpeed;
      if (this.alpha >= 1 || this.alpha <= 0) {
        this.blinkSpeed *= -1;
      }

      // Reset position if out of bounds (create depth feel)
      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;
    }

    draw() {
      ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < numStars; i++) {
      stars.push(new Star());
    }
  }

  function animateStars() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach((star) => {
      star.update();
      star.draw();
    });
    requestAnimationFrame(animateStars);
  }

  window.addEventListener("resize", () => {
    resize();
    initStars();
  });
  resize();
  initStars();
  animateStars();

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
