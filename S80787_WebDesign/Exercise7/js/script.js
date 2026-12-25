document.addEventListener("DOMContentLoaded", () => {
  // 1. Automatic Slideshow + Controls
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dotsContainer = document.getElementById("slideDots");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const slideshowEl = document.querySelector(".slideshow");
  let currentIndex = 0;
  let timerId = null;

  function renderSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentIndex));
    if (dotsContainer) {
      Array.from(dotsContainer.children).forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
      });
    }
  }

  if (slides.length && dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => {
        renderSlide(i);
        restartAutoplay();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function startAutoplay() {
    stopAutoplay();
    timerId = window.setInterval(() => renderSlide(currentIndex + 1), 4000);
  }

  function stopAutoplay() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function restartAutoplay() {
    startAutoplay();
  }

  prevBtn?.addEventListener("click", () => {
    renderSlide(currentIndex - 1);
    restartAutoplay();
  });

  nextBtn?.addEventListener("click", () => {
    renderSlide(currentIndex + 1);
    restartAutoplay();
  });

  slideshowEl?.addEventListener("mouseenter", stopAutoplay);
  slideshowEl?.addEventListener("mouseleave", startAutoplay);
  startAutoplay();

  // 2. Progress Bars
  const fills = Array.from(document.querySelectorAll(".progress-fill"));
  function animateProgress() {
    fills.forEach((el) => {
      el.style.width = "0%";
      const target = Number(el.dataset.width || 0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.width = `${target}%`;
        });
      });
    });
  }
  animateProgress();
  document.getElementById("replayProgress")?.addEventListener("click", animateProgress);

  // 3. Collapsible FAQ Sections
  document.querySelectorAll(".accordion-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel?.classList.toggle("open", !expanded);
    });
  });

  // 4. Active Side Nav Link on Scroll
  const sections = Array.from(document.querySelectorAll("header[id], section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".sidenav .nav-link"));

  window.addEventListener("scroll", () => {
    const pos = window.scrollY + 140;
    let activeId = sections[0]?.id || "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= pos) activeId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  });

  // 5. Form Validation Feedback
  const form = document.getElementById("signupForm");
  const status = document.getElementById("formStatus");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      if (status) status.textContent = "Please complete all fields correctly.";
      return;
    }
    if (status) status.textContent = "Account created (demo).";
    form.reset();
  });
});
