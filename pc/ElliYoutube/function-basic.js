// 함수 선언
function doSomething(add) {
  console.log(add);
}

//함수 호출

function minus(a, b) {
  //매개변수 a, b 를 받는다.
  const minus = a - b;
  return minus;
}

//함수호출

doSomething(minus(3, 1));
