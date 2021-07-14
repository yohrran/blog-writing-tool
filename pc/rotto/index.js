const $result = document.querySelector("#result"),
  $bonus = document.querySelector("#bonus");

const candinate = Array(45)
  .fill()
  .map((el, i) => i + 1);

const shuffle = [];
for (let i = 0; i < candinate.length; i++) {
  const index = Math.floor(Math.random() * candinate.length);
  const randomNum = candinate.splice(index, 1);
  console.log(randomNum);
  const value = randomNum[0];
  console.log(value);

  shuffle.push(randomNum[0]);
}
const winBalls = shuffle.slice(0, 6).sort((a, b) => a - b);
console.log(winBalls);
const bonus = shuffle[6];
console.log(bonus);

for (let i = 0; i < 6; i++) {
  setTimeout(() => {
    const div = document.createElement("div");
    div.textContent = winBalls[i];
    $result.appendChild(div);
  }, (i + 1) * 1000);
}

setTimeout(() => {
  const div = document.createElement("div");
  div.textContent = bonus;
  $bonus.appendChild(div);
}, 7000);
