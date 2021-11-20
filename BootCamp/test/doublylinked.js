const DoubleLinst = function () {
  const list = {};

  list.head = null;
  list.tail = null;

  list.addToTail = function (value) {
    if (!list.head) {
      list.head = list.tail = Node(value);
    } else {
      let prevTail = list.tail;
      list.tail = node(value);
      prevTail.next = list.tail;
      list.tail.next = null;
    }
  };

  list.removeHead = function () {
    if (!list.head) {
      return null;
    } else {
      let firstHead = list.head;
      list.head = list.tail;
      return firstHead.value;
    }
  };

  list.contains = function (target) {
    let findValue = false;

    while (list.head) {
      if (list.head.value === target) {
        return (findValue = true);
      } else {
        list.head = list.head.next;
      }
    }

    return findValue;
  };

  const Node = function (value) {
    const node = {};

    node.value = valie;
    node.next = null;

    return node;
  };
};
