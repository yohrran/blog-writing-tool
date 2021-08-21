const $wraaper = document.querySelector("#wrapper");

const total = 12;
const colors = ["red", "orange", "yellow", "green", "white", "pink"];

let colorCopy = colors.concat(colors);
let shuffled = [];
let clicked = [];
let complited = [];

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
  }, 5000);
}

function onClickCard() {
  this.classList.toggle("flipped");
  clicked.push(this);

  if (clicked.length !== 2) {
    return;
  }

  if (
    clicked[0].querySelector(".card-back").style.backgroundColor ===
    clicked[1].querySelector(".card-back").style.backgroundColor
  ) {
    complited.push(clicked[0]);
    complited.push(clicked[1]);
    clicked = [];
    return;
  }

  clicked[0].classList.remove("flippend");
  clicked[1].classList.remove("flippend");
  clicked = [];
}

function startGame() {
  shuffle();
  for (let i = 0; i < total; i += 1) {
    const card = createCard(i);
    card.addEventListener("click", onClickCard);
    $wraaper.appendChild(card);
  }
  lookCard();
}
startGame();
