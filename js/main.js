document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initTypewriter();
  initProjectCarousel();
  initLightbox();
  initFloatingFlowers();
  initClickSparkles();
});

// Menú hamburguesa responsive
function initMobileMenu() {
  const toggleBtn = document.querySelector(".nav__toggle");
  const navMenu = document.querySelector(".nav__menu");

  if (!toggleBtn || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove("is-open");
    toggleBtn.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navMenu.classList.toggle("is-open");
    toggleBtn.classList.toggle("is-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (navMenu.classList.contains("is-open") && !e.target.closest(".nav")) {
      closeMenu();
    }
  });
}

// Efecto máquina de escribir en index.html
function initTypewriter() {
  const titleElement = document.getElementById("texto-animado");
  if (!titleElement) return;

  const phrase = "El escritorio de oscarina.";
  const typingSpeed = 75;
  let charIndex = 0;

  const typeNextChar = () => {
    if (charIndex < phrase.length) {
      titleElement.textContent += phrase.charAt(charIndex);
      charIndex++;
      setTimeout(typeNextChar, typingSpeed);
    }
  };

  typeNextChar();
}

// Carrusel de imágenes en proyecto.html
function initProjectCarousel() {
  const track = document.querySelector(".carrusel__track");
  const slides = document.querySelectorAll(".js-slide");
  const dots = document.querySelectorAll(".carrusel__dot");
  const prevBtn = document.getElementById("btn-anterior");
  const nextBtn = document.getElementById("btn-siguiente");

  if (!track || slides.length === 0) return;

  let currentSlide = 0;

  const updateActiveClasses = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
    });
  };

  const goToSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    const targetSlide = slides[currentSlide];

    track.scrollTo({
      left: targetSlide.offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });

    updateActiveClasses(currentSlide);
  };

  if (nextBtn) {
    nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => goToSlide(index));
  });

  track.addEventListener("scroll", () => {
    const scrollCenter = track.scrollLeft + track.clientWidth / 2;
    slides.forEach((slide, index) => {
      const slideStart = slide.offsetLeft - track.offsetLeft;
      const slideEnd = slideStart + slide.offsetWidth;
      if (scrollCenter >= slideStart && scrollCenter < slideEnd && currentSlide !== index) {
        currentSlide = index;
        updateActiveClasses(currentSlide);
      }
    });
  });

  updateActiveClasses(0);
}

// Lightbox para ampliar imágenes en proyecto.html
function initLightbox() {
  const galleryContainer = document.querySelector(".div__papaimagen");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.getElementById("lightbox-close");

  if (!galleryContainer || !lightbox || !lightboxImg || !closeBtn) return;

  const closeLightbox = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    lightbox.classList.remove("is-active");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  };

  galleryContainer.addEventListener("click", (e) => {
    const clickedImg = e.target.closest(".item__image");
    if (!clickedImg) return;

    lightboxImg.src = clickedImg.src;
    lightboxImg.alt = clickedImg.alt || "Vista ampliada del proyecto";
    lightbox.classList.add("is-active");
    lightbox.setAttribute("aria-hidden", "false");
  });

  closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-active")) {
      closeLightbox();
    }
  });
}

// Flotación en las flores de fondo
function initFloatingFlowers() {
  const flowers = document.querySelectorAll(".flor");
  if (flowers.length === 0) return;

  flowers.forEach((flower, index) => {
    const duration = 5.5 + (index % 3) * 1.2;
    const delay = -(index * 1.3);

    flower.style.setProperty("--duracion", `${duration}s`);
    flower.style.setProperty("--retraso", `${delay}s`);
  });
}

// Chispas al hacer clic
function initClickSparkles() {
  const sparkleColors = ["#a78bfa", "#c084fc", "#6d1879", "#818cf8", "#e879f9"];
  const sparkleCount = 7;

  document.addEventListener("click", (e) => {
    if (e.target.closest("a, button, input, textarea, .lightbox, .item__image")) return;

    for (let i = 0; i < sparkleCount; i++) {
      const sparkle = document.createElement("span");
      sparkle.classList.add("click-sparkle");

      const angle = (Math.PI * 2 * i) / sparkleCount + (Math.random() - 0.5) * 0.5;
      const distance = 28 + Math.random() * 28;
      const endX = e.clientX + Math.cos(angle) * distance;
      const endY = e.clientY + Math.sin(angle) * distance;
      const color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
      const size = 8 + Math.random() * 7;

      sparkle.style.setProperty("--start-x", `${e.clientX}px`);
      sparkle.style.setProperty("--start-y", `${e.clientY}px`);
      sparkle.style.setProperty("--end-x", `${endX}px`);
      sparkle.style.setProperty("--end-y", `${endY}px`);
      sparkle.style.setProperty("--sparkle-color", color);
      sparkle.style.width = `${size}px`;
      sparkle.style.height = `${size}px`;

      document.body.appendChild(sparkle);
      sparkle.addEventListener("animationend", () => sparkle.remove());
    }
  });
}