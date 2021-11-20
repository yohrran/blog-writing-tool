const arr = [10, 16, 5, 2, 1, 6, 3, 8, 9, 11, 19, 4];

function quickSort(arr, left = 0, right = arr.length - 1) {
  if (left >= right) {
    return;
  }

  
  let i = (pivotbasic(arr, left, right));
  
  quickSort(arr, left, i - 1);
  quickSort(arr, i, right)

  function pivotbasic(arr, left, right) { 
    let mid = Math.floor((left + right) / 2);

    let temp = 0;

    while (left <= right) {
      while (arr[left] < arr[mid]) {
        left++;
      };
      while (arr[right] > arr[mid]) {
        right--;
      }
      temp = arr[left];
      arr[left] = arr[right];
      arr[right] = temp;

      left++;
      right--;
    }
    return left;
  }

  return arr;
}

const re2 = quickSort(arr);

