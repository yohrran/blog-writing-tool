const toggleBtn = document.querySelector(".navbar__toogleBtn");
const menu = document.querySelector(".navbar__menu");
const icons = document.querySelector(".navbar__icons");

function clickOn(ev) {
  menu.classList.toggle("active");
  icons.classList.toggle("active");
}
toggleBtn.addEventListener("click", clickOn);
