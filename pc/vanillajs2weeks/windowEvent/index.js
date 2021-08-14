const colors = ["#1abc9c", "#3498db", "#9b59b6", "#f39c12", "#e74c3c"];

const h1 = document.querySelector(".main");

function handleClick() {
  h1.style.color = colors[0];
  h1.textContent = "The mouse is here!";
}

function handleDown() {
  h1.style.color = colors[1];
  h1.textContent = "The mouse is gone!";
}

function handleWindow() {
  h1.style.color = colors[2];
  h1.textContent = "you just resized!";
}

function hadnleMouse() {
  h1.style.color = colors[4];
  h1.textContent = "That was a clicked";
}

h1.addEventListener("mouseover", handleClick);
h1.addEventListener("mouseout", handleDown);
window.addEventListener("resize", handleWindow);
window.addEventListener("contextmenu", hadnleMouse);
