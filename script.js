// Smooth scroll effect
document.querySelectorAll('a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    if (this.getAttribute('href').startsWith("#")) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
/* ================= NAVBAR TOGGLE ================= */

const toggler = document.querySelector(".navbar-toggler");
const navMenu = document.querySelector(".nav-menu");
const menu = document.querySelector("#navbarNav");



/* CLOSE MENU ON LINK CLICK */
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});
