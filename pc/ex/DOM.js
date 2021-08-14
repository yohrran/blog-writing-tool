//button 아이디를 가진 요소를 선택하여 '$el' 변수에 대입
const $el = document.getElementById("button");

//button 아이디를 가진 요소의 텍스트를 변경할 수 있다
$el.textContent = "Button!!!!!!!";

//it 클래스를 가진 '모든 요소들'을 선택하여 '$it' 변수에 대입
const $it = document.getElementsByClassName("it");

//container 클래스를 가진 '모든 요소들'을 선택하여 $container'변수에 대입
const $container = document.getElementsByClassName("container");

//getElementsByClassName 의 결과값은 배열과 유사한 형태이므로 인덱스를 접근하여 사용한다.
$it[0].textContent = "it 1";
$it[1].textContent = "it 2";
$it[2].textContent = "it 3";

//HTML 상에서 해당 클래스를 가진 요소가 단 하나 뿐이더라도,
//getElementsByClassName의 결과값은 배열과 유사한 형태이므로 인덱스로 접근하여 사용 가능하다.
$container[0].style.backgroundColor = "green";

// li 태그를 이용한 '모든 요소들'을 선택하여 '$list' 변수에 대입

const $list = document.getElementsByTagName("li");

// p태그를 이용한 '모든 요소들'을 선택하여 '$p" 변수에 대입
const $p = document.getElementsByTagName("p");

// getElementsByTagName의 결과값은 배열과 유사한 형태이므로 인덱스로 접근하여 사용한다
$list[0].textContent = "LIST 1";
$list[1].textContent = "LIST 2";
$list[2].textContent = "LIST 3";

//위치와 상관없이 모든 p 태그를 선택하게 되므로 $p 는 총 4개의 요소를 선택되고,
//그 중 인덱스의 요소에 따라 색깔을 바꿀 수 있다.

$p[1].style.backgroundColor = "red";

const $heading = document.querySelector("h1");
$heading.textContent = "I am h1 yeah~~~~";

//h2 요소 만들어서 'h2' 변수에 할당
const h2 = document.createElement("h2");

//방금 생성한 'h2' 요소의 텍스트 설정
h2.textContent = "두번째";

//h2 요소의 스타일 설정
h2.style.fontSize = "50px";

//방금 생성한 h2 요소를 body 태그의 자식으로 추가
document.body.appendChild(h2);

const something = document.createElement("p");
for (let i = 0; i < 5; i++) {
  something.textContent = i;
  document.body.appendChild(something);
  console.log(i);
}

for (let j = 0; j < 5; j++) {
  const anything = document.createElement("p");
  anything.textContent = j;
  document.body.appendChild(anything);
  console.log(j);
}

const btn = document.querySelector("#btn");

btn.addEventListener("click", function onButtonClick() {
  alert("경고!!경고!!경고!!");
});
