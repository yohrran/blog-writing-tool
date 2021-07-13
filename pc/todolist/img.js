const body = document.querySelector("body");
const img = document.querySelector("image");

const images = ["1.jpg", "2.jpg", "3.jpg"];

const ChosenImage = images[Math.floor(Math.random() * images.length)];

const bgImage = document.createElement("img");

bgImage.src = `img/${ChosenImage}`;
body.appendChild(bgImage);
