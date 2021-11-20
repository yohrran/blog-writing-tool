function swap(array, start, end) {
  const temp = array[start];
  array[start] = array[end];
  array[end] = temp;
}

function aroundTable(array, start, end) {
  console.log(array, array[start], array[end]);
  let pivotIndex = array[Math.floor((start + end) / 2)];

  while (start <= end) {
    while (array[start] < pivotIndex) {
      start++;
    }
    while (array[end] > pivotIndex) {
      end--;
    }

    if (start <= end) {
      swap(array, start, end);
      start++;
      end--;
    }
  }
  return start;
}

function qucikSorts(array, start = 0, end = array.length - 1) {
  if (start >= end) {
    return;
  }

  let borderIndex = aroundTable(array, start, end);
  console.log(array[borderIndex]);

  qucikSorts(array, start, borderIndex - 1);
  qucikSorts(array, borderIndex, end);

  return array;
}

let arr = [10, 3, 1, 5, 7, 6, 2, 7, 10];
let result2 = qucikSorts(arr);
console.log(result2);
