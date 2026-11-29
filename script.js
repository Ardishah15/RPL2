// ============================
// SLIDESHOW FOTO
// ============================

let currentSlide = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  if (slides.length === 0) return;

  slides.forEach((slide) => {
    slide.classList.remove("active");
  });

  dots.forEach((dot) => {
    dot.classList.remove("active");
  });

  currentSlide = index;

  slides[currentSlide].classList.add("active");

  if (dots[currentSlide]) {
    dots[currentSlide].classList.add("active");
  }
}

// Ganti foto otomatis setiap 5 detik
if (slides.length > 1) {
  setInterval(() => {
    currentSlide++;

    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }

    showSlide(currentSlide);
  }, 5000);
}

// ============================
// NAVBAR DAN MENU HP
// ============================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const indicator = document.querySelector(".nav-indicator");

const pageSections = document.querySelectorAll(
  "#beranda, #informasi, #bantuan",
);

// Memindahkan kapsul biru
function moveIndicator(link) {
  if (!link || !indicator || !navMenu) return;

  const menuRect = navMenu.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();

  indicator.style.left = linkRect.left - menuRect.left + "px";

  indicator.style.top = linkRect.top - menuRect.top + "px";

  indicator.style.width = linkRect.width + "px";
  indicator.style.height = linkRect.height + "px";
}

// Mengaktifkan menu
function setActiveMenu(link) {
  if (!link) return;

  navLinks.forEach((item) => {
    item.classList.remove("active");
  });

  link.classList.add("active");

  moveIndicator(link);
}

// Klik menu navigasi
navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    setActiveMenu(this);

    if (navMenu) {
      navMenu.classList.remove("open");
    }
  });
});

// Deteksi bagian halaman saat scroll
function updateActiveMenu() {
  let currentSection = "beranda";

  pageSections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop <= 160) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === "#" + currentSection) {
      if (!link.classList.contains("active")) {
        setActiveMenu(link);
      }
    }
  });

  // Transparan hanya di Beranda
  const header = document.querySelector(".site-header");

  if (header) {
    header.classList.toggle("home-transparent", currentSection === "beranda");
  }
}

window.addEventListener("scroll", updateActiveMenu);

// Tombol menu HP
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");

    const activeLink = document.querySelector(".nav-link.active");

    moveIndicator(activeLink);
  });
}

// Sesuaikan posisi saat ukuran layar berubah
window.addEventListener("resize", () => {
  const activeLink = document.querySelector(".nav-link.active");

  moveIndicator(activeLink);
});

// Posisi awal navbar
window.addEventListener("load", () => {
  updateActiveMenu();
  const activeLink = document.querySelector(".nav-link.active");

  moveIndicator(activeLink);
});

// ============================
// TAHUN OTOMATIS
// ============================

const tahun = document.getElementById("tahun");

if (tahun) {
  tahun.textContent = new Date().getFullYear();
}

/* ======================================
   ANIMASI VISI DAN MISI
   ZOOM IN DAN ZOOM OUT BERULANG
====================================== */

function initRevealCards() {
  const container = document.querySelector(".informasi-container");
  const cards = document.querySelectorAll(".reveal-card");

  if (!container || !cards.length) return;

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        cards.forEach((card) => {
          card.classList.toggle("show", entry.isIntersecting);
        });
      });
    },
    {
      threshold: 0.15,
      rootMargin: "-20% 0px -20% 0px",
    },
  );

  observer.observe(container);

  document.body.classList.add("reveal-ready");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initRevealCards);
} else {
  initRevealCards();
}
