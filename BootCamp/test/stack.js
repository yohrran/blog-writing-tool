// class Stack {
//   constructor() {
//     this.top = null;
//   }
//   makeNode(value) {
//     return {
//       value,
//       below: null,
//     };
//   }
//   push(...values) {
//     for (let value of values) {
//       const node = this.makeNode(value);
//       if (this.top === null) {
//         this.top = node;
//       } else {
//         node.below = this.top;
//         this.top = node;
//       }
//     }
//   }
//   pop() {
//     if (this.size() === 0) return;
//     let popped;
//     if (this.top && this.top.below) {
//       popped = this.top;
//       this.top = this.top.below;
//     } else {
//       popped = this.top;
//       this.top = null;
//     }
//     return popped.value;
//   }
//   contains(value) {
//     let clone = this.top;
//     while (clone !== null) {
//       if (clone.value === value) {
//         return true;
//       }
//       clone = clone.below;
//     }
//     return false;
//   }
//   size() {
//     let count = 0;
//     let clone = this.top;
//     while (clone !== null) {
//       count += 1;
//       clone = clone.below;
//     }
//     return count;
//   }
// }

// class Node {
//   constructor(value) {
//     this.value = value;
//     this.next = null;
//   }
// }

// class Stack {
//   constructor() {
//     this.top = null;
//     this.bottom = null;
//     this.length = 0;
//   }

//   peek() {
//     return this.top;
//   }
//   push(value) {
//     const newNode = new Node(value);

//     if (this.length === 0) {
//       this.top = newNode;
//       this.bottom = newNode;
//     } else {
//       const holdingPointer = this.top;
//       this.top = newNode;
//       this.top.next = holdingPointer;
//     }
//     this.length++;
//     return this;
//   }

//   pop() {
//     if (!this.top) return null;
//     if (this.top === this.bottom) {
//       this.bottom = null;
//     }
//     this.top = this.top.next;
//     this.length--;
//     return this;
//   }
// }

// const myStack = new Stack();
// console.log(myStack);
