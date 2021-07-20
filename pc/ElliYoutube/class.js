"use strict";
//object-oriented programming
//class: template
//object: instance of a class
//javascriot classes
// - introduce in ES6
// - syntacical sugar over prototype-based inheritance

// 1. class declarations

class Person {
  //constructor
  constructor(name, age) {
    //fields
    this.name = name;
    this.age = age;
  }

  // methods
  speak() {
    console.log(`${this.name}: hello!`);
  }
}

const ellie = new Person("yohan", 29);

console.log(ellie.name);
console.log(ellie.age);

ellie.speak();

// 2.getter and setters
class User {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  get age() {
    return this._age;
  }
  set age(value) {
    // if (value < 0) {
    //   throw Error("age cna not be negative");
    // }
    this._age = value < 0 ? 0 : value;
  }
}

const user1 = new User("steav", "job", -1);
//사람 나이가 -1? 사용자가 잘못된 값을 입력하면 그것을 막아주게 하는게 게터,세터다.
//get 은 값을 리턴하고, set으로 값을 설정한다.
console.log(user1.age);

// 3.fields (publick, private)
// too soon! 아직 쓰기에는 무리

class Experiment {
  publicField = 2;
  #privateField = 0;
  //해시태그를 이용시 값이 내부에서만 보이고 밖에서는 보이지 않는다.
}
const experiment = new Experiment();
console.log(experiment.publicField);
console.log(experiment.privateField);

//4. static properties and methods
//too soon!

class Article {
  static publisher = "dream coding";
  constructor(articelNumver) {
    this.articelNumver = articelNumver;
  }

  static printPublisher() {
    console.log(Article.publisher);
  }
}

Article.printPublisher();

//상속과 다양성
//5. INHERITANCE
//a way for one class to extend another class.
class Shape {
  constructor(width, height, color) {
    this.width = width;
    this.height = height;
    this.color = color;
  }

  draw() {
    console.log(`drawing ${this.color} color of`);
  }

  gerArea() {
    return width * this.height;
  }
}

class Rectangle extends Shape {}
class Triangle extends Shape {
  getArea() {
    return (this.width * this.height) / 2;
  }
}
// extends 를 이용해서 동일한 클래스를 재사용이 가능하다
const rectangle = new Rectangle(20, 20, "blue");
rectangle.draw();
// console.log(rectangle.getArea());

const triangle = new Triangle(30, 30, "red");
triangle.draw();
console.log(triangle.getArea());

// 6.instanceof 왼쪽에 있는 오브젝트가 오른쪽 클래스로부터 만들어져있는데 false ,ture를 반환한다.
console.log(rectangle instanceof Rectangle);
