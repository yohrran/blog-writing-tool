const toggle = document.querySelector(".navbar__toggle");
const menu = document.querySelector(".navbar__menu");
const icon = document.querySelector(".navbar__icon");

toggle.addEventListener("click", () => {
  menu.classList.toggle("watch");
  icon.classList.toggle("watch");
  console.log("hello");
});
