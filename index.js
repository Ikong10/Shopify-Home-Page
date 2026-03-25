const nav = document.querySelector("nav");
const mobileMenuButton = document.getElementById("mobileMenuButton");

if (nav && mobileMenuButton) {
  mobileMenuButton.addEventListener("click", () => {
    nav.classList.toggle("nav-open");
  });

  nav.querySelectorAll(".nav-links a, .nav-links button").forEach((el) => {
    el.addEventListener("click", () => {
      nav.classList.remove("nav-open");
    });
  });
}
