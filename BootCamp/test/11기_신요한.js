function BinarySearchTree(value) {
  this.value = value;
  this.left = null;
  this.right = null;
}

/*

아래에 주어진 Static Method `findKen`을 구현하세요.
(Static Method가 무엇인지는 테스트 종료 후 조사해보세요.)

[요구사항]
주어진 BST 내에서 주어진 2개의 노드의 "켄" 노드를 찾아 반환해야 합니다.
2개의 노드가 주어졌을때 "켄" 노드란 아래 조건을 충족하는 노드입니다.

- 주어진 2개의 노드로부터 가장 가까운 부모 노드입니다.
- 부모 노드란, 자기 자신을 포함합니다.

[IMPORTANT! - 제출방법]
- 로컬에서 파일을 생성하고 tree.js 파일 내용 전체를 복사/붙여넣어주세요.
- 각자 본인에게 할당된 구글 드라이브에 업로드하여 제출해주세요.
- 파일 이름은 `XX기_[본인이름].js` 형식으로 해주세요. 예) 99기_허근행.js
- 테스트 마감 시간 전까지 업로드가 완료되어야 합니다.

[Codesandbox Tip]
- 화면 우측 하단에 `console`을 클릭하시면 콘솔 메시지를 확인할 수 있습니다.

*/
BinarySearchTree.findKen = function (root, a, b) {
  if (root === null) {
    return null;
  }

  if (root === a && root === b) {
    return root;
  }

  let left = this.findKen(root.left, a, b);
  let right = this.findKen(root.right, a, b);

  if (left !== null && right !== null) {
    return root.left;
  }
};

BinarySearchTree.prototype.insert = function (value) {
  const node = new BinarySearchTree(value);

  if (value < this.value) {
    if (this.left) {
      this.left.insert(value);
    } else {
      this.left = node;
    }
  } else {
    if (this.right) {
      this.right.insert(value);
    } else {
      this.right = node;
    }
  }
};

BinarySearchTree.prototype.contains = function (value) {
  if (value === this.value) {
    return true;
  }

  if (value < this.value) {
    if (this.left) {
      return this.left.contains(value);
    }
  }

  if (value > this.value) {
    if (this.right) {
      return this.right.contains(value);
    }
  }

  return false;
};
