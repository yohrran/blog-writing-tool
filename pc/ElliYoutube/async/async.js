//asnyc && await
//clear style of using promise

// 1. async 간단하게 promise 를 만들 수 있다
async function fetchUser() {
  return "ellie";
}
const user = fetchUser();
console.log(user);

// 2. await async 쓰여진 함수 안에서 사용가능하다
