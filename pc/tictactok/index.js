const $table = document.createElement("table");
const $result = document.createElement("div");
const rows = [];
//배열생성
let turn = "o";
//[
//[td, td, td],
//[td, td, td],
//[td, td, td],
// ]

console.log(rows);
function checkWinner(target) {
  // const rowsIndex = target.parentNode.rowIndex;
  // //부모요소의 rowindex를 가지고오고
  // const cellsIndex = target.cellIndex;
  // //타겟의 cellindex를 가지고온다
  // console.log(rowsIndex, cellsIndex);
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
  //칸 체크, 세 칸다 채워졌는가? 검사는 false로 승자일 때 true로 바꿔준다.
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

function callback(event) {
  if (event.target.textContent !== "") {
    console.log("빈칸이 아닙니다.");
    return;
    //칸의 글자가 있는가?
  }
  event.target.textContent = turn;
  //누가 이겼는가?
  if (checkWinner(event.target)) {
    //checkwinner함수에서 true, false가 올테고 함수 자체가 true, false
    $result.textContent = `${turn}승리!!`;
    $table.removeEventListener("click", callback); //끝나면 동작 멈춤
    return;
  }
  //무승부 체크

  // let draw = true;
  // rows.forEach((row) => {
  //   row.forEach((cell) => {
  //     if (!cell.textContent) {
  //       draw = false;
  //     }
  //   });
  // });
  // if (draw) {
  //   $result.textContent = `draw!!`;
  //   return;
  // }

  const draw = rows.flat().every((cell) => cell.textContent);
  //flat은 2차원배열을 1차원 배열로 바꿔준다.
  //every는 모는 칸이 없어야 ture, 한 칸이라도 있으면 false
  //somed은 한 칸이라도 있으면 true, 모든 칸이 닫혀어 false
  console.log(draw);
  if (draw) {
    $result.textContent = `무승부!`;
    return;
  }

  if (turn === "o") {
    turn = "x";
  } else {
    turn = "o";
  }
}

for (let i = 0; i < 3; i++) {
  const $tr = document.createElement("tr");
  $table.append($tr);
  const cells = [];
  //줄 rows의 넣을 배열 아래에 cells추가
  rows.push(cells);
  for (let j = 0; j < 3; j++) {
    const $td = document.createElement("td");
    cells.push($td);
    $tr.append($td);
  }
}

$table.addEventListener("click", callback);
//이벤트 버블링 효과

document.body.append($table);
document.body.append($result);
