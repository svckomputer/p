const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const navParent = document.querySelector(".nav-parent");
const navGroup = document.querySelector('[data-nav-group="tools"]');
const year = document.querySelector("#year");
const revealItems = document.querySelectorAll(".reveal");
const sliders = document.querySelectorAll("[data-slider]");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });
}

if (navParent && navGroup) {
  navParent.addEventListener("click", () => {
    const isOpen = navGroup.classList.toggle("is-open");
    navParent.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  document.addEventListener("click", (event) => {
    if (navGroup.contains(event.target) || event.target === menuToggle) {
      return;
    }

    navGroup.classList.remove("is-open");
    navParent.setAttribute("aria-expanded", "false");
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
  }
);

revealItems.forEach((item) => observer.observe(item));

sliders.forEach((slider) => {
  const slides = Array.from(slider.querySelectorAll(".review-slide"));
  const dots = Array.from(slider.querySelectorAll("[data-slider-dot]"));
  const prevButton = slider.querySelector("[data-slider-prev]");
  const nextButton = slider.querySelector("[data-slider-next]");

  if (!slides.length) {
    return;
  }

  let activeIndex = slides.findIndex((slide) => slide.classList.contains("is-active"));

  if (activeIndex < 0) {
    activeIndex = 0;
  }

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === activeIndex);
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === activeIndex);
    });
  };

  const startAutoplay = () =>
    window.setInterval(() => {
      showSlide(activeIndex + 1);
    }, 5000);

  let autoplayId = startAutoplay();

  prevButton?.addEventListener("click", () => {
    showSlide(activeIndex - 1);
  });

  nextButton?.addEventListener("click", () => {
    showSlide(activeIndex + 1);
  });

  dots.forEach((dot, dotIndex) => {
    dot.addEventListener("click", () => {
      showSlide(dotIndex);
    });
  });

  slider.addEventListener("mouseenter", () => {
    window.clearInterval(autoplayId);
  });

  slider.addEventListener("mouseleave", () => {
    window.clearInterval(autoplayId);
    autoplayId = startAutoplay();
  });
});
