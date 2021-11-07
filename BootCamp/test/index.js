// class User {
//   constructor(name) { //class 는  User라는 이름을 가진 함수를 만든다 생성자 메서드 constructor에서 가져온다
//     this.name = name;
//   }

//   sayHi() {
//     alert(this.name);
//   }
// }

// let user = new User("Jogn");
// user.sayHi();

// class Queue {
//   constructor(...items) {
//     this.reverse = false;
//     thie.queue = [...items];
//   }

//   enqueue(...items) {
//     return this.reverse
//       ? this.queue.push(...items)
//       : this.queue.unshift(...items);
//   }
//   dequeue() {
//     return this.reverse ? this.queue.shift() : this.queue.pop();
//   }
// }

class Node {
  constructor(value, next, prev) {
    this.value = value;
    this.next = next;
    this.prev = prev;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  addToHead(value) {
    const node = new Node(value, null, this.head);
    if (this.head) this.head.next = node;
    else this.tail = node;
    this.head = head;
  }
  addToTail(value) {
    const node = new Node(value, this.tail, null);
    if (this.tail) this.tail.prev = node;
    else this.head = node;
    this.tail = node;
  }
  removeHead() {
    if (!this.head) return null;
    const value = this.head.value;
  }
}
