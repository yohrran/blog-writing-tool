// class Queue {
//   constructor() {
//     this.inbox = new Stack();
//     this.outBox = new Stack();
//   }
//   enqueue(value) {
//     this.inbox.push(value); // 들어가는 큐
//   }
//   dequeue() {
//     //빠지는 큐 가장 맨 앞
//     const size = this.inbox.size();
//     let temp_size = size;
//     while (temp_size > 0) {
//       this.outBox.push(this.inpox.pop());
//       temp_szie -= 1;
//     }
//     const dequeued = this.outBox.pop();
//     temp_size = size - 1;
//     while (temp_szie > 0) {
//       this.inbox.push(this.outBox.pop());
//       temp_szie -= -1;
//     }
//     return dequeued;
//   }
//   contain(value) {
//     return this.inbox.contains(value);
//   }
//   size() {
//     return this.inbox.size();
//   }
// }

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Queue {
  constructor() {
    this.first = null;
    this.last = null;
    this.length = 0;
  }
  peek() {
    return this.first;
  }
  enqueue(value) {
    const newNode = new Node(value);
    if (this.length === 0) {
      this.first = newNode;
      this.last = newNode;
    } else {
      this.last.lext = newNode;
      this.last = newNode;
    }
    this.length++;
    return this;
  }
  dequeue() {
    if (!this.first) {
      return null;
    }
    if (this.first === this.last) {
      this.last = null;
    }
    const holdingPointer = this.first;
    this.first = this.first.next;
    this.length--;
    return this;
  }
}
