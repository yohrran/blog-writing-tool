class Node {
  constructor(data, next = null) {
    //링크드리스트의 tail(마지막은 null이기 때문에)
    this.data = data;
    this.next = next;
  }
}

class LinkedList {
  constructor() {
    this.head = null; //처음에 데이터가 없다면 null;
    this.size = 0; //리스트의 크기를 찾기위해 사용 디폴트는 0으로 지정
  }

  //첫 번째 삽입
  insertFirst(data) {
    this.head = new Node(data, this.head); //head에 새로운 node가 들어가고 기존의 해드는 next로 밀린다
    this.size++;
  }

  //마지막 삽입
  insertLast(data) {
    let node = new Node(data);
    let current;

    //if empty, make head
    if (!this.head) {
      this.head = node;
    } else {
      current = this.head;

      while (current.next) {
        //this.head에 next가 있다면, 즉 next가 null이 아니라면
        current = current.next; //current는 current.next가 되고
      }

      current.next = node; //current.next 새로넣은 node가 된다
    }
    this.size++; //length 1증가
  }
}
