const $table = document.createElement("table");
const $result = document.createElement("div");
const rows = [];

let turn = "o";

function checkWinner(target) {
  let rowsIndex;
  let cellsIndex;
  rows.forEach((row, ri) => {
    row.forEach((cell, ci) => {
      if (cell === target) {
        rowsIndex = ri;
        cellsIndex = ci;
      }
    });
  });
  let hasWinner = false;
  if (
    rows[rowsIndex][0].textContent === turn &&
    rows[rowsIndex][1].textContent === turn &&
    rows[rowsIndex][2].textContent === turn
    //가로줄 검사
  ) {
    hasWinner = true;
  }
  if (
    rows[0][cellsIndex].textContent === turn &&
    rows[1][cellsIndex].textContent === turn &&
    rows[2][cellsIndex].textContent === turn
    //세로줄 검사
  ) {
    hasWinner = true;
  }
  if (
    rows[0][0].textContent === turn &&
    rows[1][1].textContent === turn &&
    rows[2][2].textContent === turn
    //대각선
  ) {
    hasWinner = true;
  }
  if (
    rows[0][2].textContent === turn &&
    rows[1][1].textContent === turn &&
    rows[2][0].textContent === turn
    //대각선
  ) {
    hasWinner = true;
  }
  return hasWinner;
}

function hasWinnerAndDraw(target) {
  //승자가 있으면
  const hasWinner = checkWinner(target);
  if (hasWinner) {
    $result.textContent = `${turn} 승리!!`;
    $table.removeEventListener("click", callback); //끝나면 동작 멈춤
    return;
  }
  const draw = rows.flat().every((cell) => cell.textContent);
  if (draw) {
    $result.textContent = "무승부입니다.";
    return;
  }
  turn = turn === "x" ? "o" : "x";
}

let clickable = true;

function callback(event) {
  if (!clickable) {
    return;
  }
  if (event.target.textContent !== "") {
    console.log("빈칸이 아닙니다.");
    return;
  }
  event.target.textContent = turn;
  hasWinnerAndDraw(event.target);

  if (turn === "x") {
    clickable = false;
    setTimeout(() => {
      const emptyCells = rows.flat().filter((v) => !v.textContent);
      const randomCells =
        emptyCells[Math.floor(Math.random() * emptyCells.length)];
      randomCells.textContent = "x";
      hasWinnerAndDraw(event.target);
      clickable = true;
    }, 500);
  }
}

for (let i = 0; i < 3; i++) {
  const $tr = document.createElement("tr");
  $table.append($tr);
  const cells = [];
  rows.push(cells);
  for (let j = 0; j < 3; j++) {
    const $td = document.createElement("td");
    cells.push($td);
    $tr.append($td);
  }
}

$table.addEventListener("click", callback);

document.body.append($table);
document.body.append($result);
