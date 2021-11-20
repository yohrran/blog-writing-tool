// state : pending - fulfilled or rejected
//Producer vs consumer

// 1. Producer
//새로운 프로미스가 만들어질 때, excutor바로 작동한다
const promise = new Promise((resolve, reject) => {
  // doing some heavy work(network, read files);
  setTimeout(() => {
    resolve("ellie");
    // reject(new Error("no network"));
  }, 2000);
});

//2. Consumers: then, catch, finally
promise
  .then((value) => {
    console.log(value);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("finally");
  });

//3. Promise chaining
const fetchNumber = new Promise((reslove, reject) => {
  setTimeout(() => {
    reslove(1);
  }, 1000);
});

fetchNumber
  .then((num) => num * 2)
  .then((num) => num * 3)
  .then((num) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(num - 1);
      }, 1000);
    });
  })
  .then((num) => console.log(num));


// 