//promis는 비동기적이다

//1. 상태
//2. 데이터를 제공하는 사람과 쓰는 사람을 이해한다

//1. Producer
//when new promise is created, the ececutor run automatically
//promise 는 클래스다
const promise = new Promise((reslove, reject) => {
  //doing some heavy work(network, read files)
  console.log("doing somethig...");
  setTimeout(() => {
    // reslove("ellie");
    reject(new Error("no network"));
  }, 2000);
});

//2. Consumers: then, catch, finally 값을 받아 올 수 있다
//then은 성공적으로 실했을 시 값이 나온다, catch는 error 메시지를 작성할 수 있다, finally는 위에 다 나오고 마지막에 나온다
promise
  .then((value) => {
    console.log(value);
  })
  .catch((error) => {
    console.log("error");
  })
  .finally(() => {
    console.log("finally");
  });

// 3.Promise chainingconst
const fetchNumber = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve(1);
  }, 1000);
});

fetchNumber
  .then((num) => num * 2)
  .then((num) => num * 3)
  .then((num) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => resolve(num - 1), 1000);
    });
  })
  .then((num) => console.log(num));
