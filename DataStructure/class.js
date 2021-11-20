//클래스는 객체 지향 프로그래밍에서 특정 객체를 생성하기 위해 변수와 메소드를 정의하는 일종의 틀로,
//객체를 정의하기 위한 상태(멤버 변수)와 메서드(함수)로 구성된다.

// class User {
//   constructor(name) {
//     this.name = name;
//   }

//   sayHi() {
//     alert(this.name);
//   }
// }

// let user = new User("John");

// user.sayHi();

//1. 새로운 객체가 생성된다
//2. 넘겨받은 인수와 함께 constructor 가 자동으로 실행. 이때 인수 "John"이 this.name에 할당된다
//이런 과정을 거친 후에 user.sayHi() 같은 객체 메서드를 호출할 수 있다.

class User {
  constructor(name) {
    this.name = name;
  }

  get name() {
    return this._name;
  }
  set name(value) {
    if (value.length < 4) {
      alert("이름이 너무 짧습니다.");
      return;
    }
    this._name = value;
  }
}

let user = new User("Jhn");
alert(user.name);
