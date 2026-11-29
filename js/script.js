const header = document.querySelector(".site-header");
const navLinks = document.querySelector(".site-header .nav-links");
const menuBtn = document.querySelector("#menu-btn");
const navCloseBtn = document.querySelector("#nav-close");

const searchOverlay = document.querySelector(".search-overlay");
const searchBtn = document.querySelector("#search-btn");
const closeSearchBtn = document.querySelector("#close-search");
const searchForm = document.querySelector("#search-form");
const searchBox = document.querySelector("#search-box");

const scrollTopBtn = document.querySelector("#ctaTop");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// Open and close mobile menu
menuBtn.addEventListener("click", function () {
  navLinks.classList.add("open");
});

navCloseBtn.addEventListener("click", function () {
  navLinks.classList.remove("open");
});

// Open and close search popup
searchBtn.addEventListener("click", function () {
  searchOverlay.classList.add("open");
  searchBox.focus();
});

closeSearchBtn.addEventListener("click", function () {
  searchOverlay.classList.remove("open");
});

// Filter packages when searching
searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const query = searchBox.value.toLowerCase().trim();
  const packageCards = document.querySelectorAll(".package-card");
  const noResults = document.querySelector("#no-results");
  let matches = 0;

  packageCards.forEach(function (card) {
    const text = card.innerText.toLowerCase();
    if (text.includes(query)) {
      card.style.display = "block";
      matches++;
    } else {
      card.style.display = "none";
    }
  });

  if (matches === 0) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }

  searchOverlay.classList.remove("open");
  document.querySelector("#packages").scrollIntoView({ behavior: "smooth" });
});

// Sticky header and back-to-top button on scroll
window.addEventListener("scroll", function () {
  navLinks.classList.remove("open");

  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
});

// Smooth scroll to top
scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Handle contact form submission without page reload
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const userName = contactForm.querySelector('input[name="name"]').value;
  formStatus.textContent = "Thank you, " + userName + "! Your inquiry has been received.";
  contactForm.reset();
});
