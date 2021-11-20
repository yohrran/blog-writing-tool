// async & await

// 1.async

async function fetchUser() {
  //do network request; in 10 sec..
  // promise안에 resolve, reject를 입력안하면 계속 pendding에서 멈춰있다.
  return "ellie";
}

const user = fetchUser();
user.then(console.log);
console.log(user);

// 2. awiat
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getApple() {
  //3초간 기다리고 사과가 나온다.
  await delay(2000);
  return "🍎";
}

async function getBananan() {
  //3초 있다가 바나나가 나온다
  await delay(1000);
  return "🍌";
}

// 3. useful Promise Apls

function pickAllFruits() {
  return Promise.all([getApple(), getBananan()]).then((fruits) =>
    fruits.join(" + ")
  );
}

pickAllFruits().then(console.log);

function pickOnlyOne() {
  return Promise.race([getApple(), getBananan()]);
}

pickOnlyOne().then(console.log);
