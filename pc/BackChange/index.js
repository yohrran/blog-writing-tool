const $screen = document.querySelector("#screen"),
  $result = document.querySelector("#result");

let start;
let finish;
const tries = [];
let timeoutId;
$screen.addEventListener("click", (event) => {
  if (event.target.classList.contains("waiting")) {
    $screen.classList.remove("waiting");
    $screen.classList.add("ready");
    $screen.textContent = "초록색이 되면 클릭하세요";
    timeoutId = setTimeout(() => {
      start = new Date();
      $screen.classList.remove("ready");
      $screen.classList.add("now");
      $screen.textContent = "클릭하세요!!";
    }, Math.random() * 3000);
  } else if (event.target.classList.contains("ready")) {
    clearTimeout(timeoutId);
    $screen.classList.remove("ready");
    $screen.classList.add("waiting");
    $screen.textContent = "너무 빨리 누르셨습니다.";
  } else if (event.target.classList.contains("now")) {
    finish = new Date();
    const value = finish - start;
    tries.push(value);
    console.log(tries);
    const average = tries.reduce((a, c) => a + c) / tries.length;
    $result.textContent = `현재 속도 ${value}ms, 평균 : ${average}ms`;
    const topfive = tries.sort((p, c) => p - c).slice(0, 5);
    topfive.forEach((top, index) => {
      $result.append(document.createElement("br"), `${index + 1}위: ${top}ms`);
    });
    start = null;
    finish = null;
    $screen.classList.remove("now");
    $screen.classList.add("waiting");
    $screen.textContent = "클릭해서 시작하세요";
  }
});
