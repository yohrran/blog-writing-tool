// function mergeSort(arr) {
//   if (arr.length < 2) {
//     // 배열이 나눠지다가 하나만 남았을 땐 배열 자체를 리턴
//     return arr;
//   }

//   const mid = Math.floor(arr.length / 2); // 배열 길이의 반을 기준으로 왼쪽과 오른쪽을 나눈다.

//   const left = arr.slice(0, mid);
//   const right = arr.slice(mid);
//   console.log(left, right);
//   return merge(mergeSort(left), mergeSort(right)); // 분열 시작 왼쪽과 오른쪽을 서로 의 길이가 1이 될 때 까지 분할
// }

// function merge(left, right) {
//   const result = [];

//   while (left.length !== 0 && right.length !== 0) { // 재귀
//     // 이제 길이가 2이상인 배열들이 각각 서로의 크기를 비교해서 작은 숫자 먼저 result에 들어간다.
//     left[0] <= right[0]
//       ? result.push(left.shift())
//       : result.push(right.shift());
//   }
//   console.log(result);
//   while (left.length) {
//     // 왼쪽과 오른쪽 중 남은 배열이 있다면 그 배열을 그대로 뒤에 붙여준다.
//     result.push(left.shift());
//   }
//   while (right.length) {
//     result.push(right.shift());
//   }

//   return result;
// }

// const arr = [6, 7, 8, 3, 1, 2, 3, 4, 5, 10, 15, -1, 0];

// const result = mergeSort(arr);
// console.log(result);

function mergeSort(arr) {
  console.log(arr);
  if (arr.length < 2) {
    return arr;
  }

  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const rigth = arr.slice(mid);

  return merge(mergeSort(left), mergeSort(rigth));
}

function merge(left, right) {
  console.log(left, right);
  const result = [];

  while (left.length !== 0 && right.length !== 0) {
    if (left[0] < right[0]) {
      result.push(left.shift());
    } else {
      result.push(right.shift());
    }
  }

  return [...result, ...left, ...right];
}

const arr = [5, 4, 3, 1, 2, 6, 7, 8, 10];
let a = mergeSort(arr);
console.log(a);
