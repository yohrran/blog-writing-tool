//코드는 순서대로 동작한다
//hoisting : var, function declaration 가장 위로 올라간다.
//비동기
console.log("1");
console.log("2");
console.log("3");

setTimeout(() => {
  console.log("2");
}, 1000);

//비동기적인 실행이다
//동기적 콜백
function print(print) {
  print();
}
print(() => console.log("hello"));
//비동기적 콜백

function delay(print, timeout) {
  setTimeout(print, timeout);
}
delay(() => console.log("async"), 2000);

//callback hell

class UserStorage {
  loginUser(id, password, onSuccess, onError) {
    setTimeout(() => {
      if (
        (id === "ellie" && password === "dream") ||
        (id === "coder" && password === "academy")
      ) {
        onSuccess(id);
      } else {
        onError(new Error("not found"));
      }
    }, 2000);
  }

  getRoles(user, onSuccess, onError) {
    setTimeout(() => {
      if (user === "ellie") {
        onSuccess({ name: "ellie", role: "dream" });
      } else {
        onError(new Error("no access"));
      }
    }, 1000);
  }
}
console.clear();
const userStorage = new UserStorage();
const id = prompt("enter your id");
const password = prompt("enter your password");

userStorage.loginUser(
  id,
  password,
  (user) => {
    userStorage.getRoles(
      user,
      (userwithRole) => {
        alert(
          `Hello ${userwithRole.name}, you have a ${userwithRole.role} role`
        );
      },
      (error) => console.log("error")
    );
  },
  (error) => {
    console.log(error);
  }
);
