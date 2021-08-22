const $wraaper = document.querySelector("#wrapper");

const total = 12;
const colors = ["red", "orange", "yellow", "green", "white", "pink"];

let colorCopy = colors.concat(colors);
let shuffled = [];
let clicked = [];
let complited = [];
let clickable = false;

function shuffle() {
  for (let i = 0; colorCopy.length > 0; i += 1) {
    const randomIndex = Math.floor(Math.random() * colorCopy.length);
    shuffled = shuffled.concat(colorCopy.splice(randomIndex, 1));
  }
}

function createCard(i) {
  const card = document.createElement("div");
  card.className = "card";
  const cardInner = document.createElement("div");
  cardInner.className = "card-inner";
  const cardFront = document.createElement("div");
  cardFront.className = "card-front";
  const cardBack = document.createElement("div");
  cardBack.className = "card-back";
  cardBack.style.backgroundColor = shuffled[i];
  cardInner.appendChild(cardBack);
  cardInner.appendChild(cardFront);
  card.appendChild(cardInner);
  return card;
}

function lookCard() {
  document.querySelectorAll(".card").forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("flipped");
    }, 1000 + 100 * index);
  });

  setTimeout(() => {
    document.querySelectorAll(".card").forEach((card) => {
      card.classList.remove("flipped");
    });
    clickable = true;
  }, 5000);
}

function onClickCard() {
  if (!clickable || complited.includes(this) || clicked[0] === this) {
    return;
  }
  this.classList.toggle("flipped");
  clicked.push(this);
  if (clicked.length !== 2) {
    return;
  }

  const firstBackColor =
    clicked[0].querySelector(".card-back").style.backgroundColor;
  const secondBackColor =
    clicked[1].querySelector(".card-back").style.backgroundColor;

  if (firstBackColor === secondBackColor) {
    complited.push(clicked[0]);
    complited.push(clicked[1]);
    clicked = [];
    if (complited.length !== total) {
      return;
    }
    setTimeout(() => {
      alert("축하합니다!");
      resetGame();
    }, 1000);
  }
  clickable = false;

  setTimeout(() => {
    clicked[0].classList.remove("flipped");
    clicked[1].classList.remove("flipped");
    clicked = [];
    clickable = true;
  }, 500);
}

function startGame() {
  clickable = false;
  shuffle();
  for (let i = 0; i < total; i += 1) {
    const card = createCard(i);
    card.addEventListener("click", onClickCard);
    $wraaper.appendChild(card);
  }
  lookCard();
}
startGame();

function resetGame() {
  $wraaper.innerHTML = "";
  colorCopy = colors.concat(colors);
  shuffled = [];
  complited = [];
  startGame();
}
