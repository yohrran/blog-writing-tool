function same(arr1, arr2) {
  if (arr1.length !== arr2.length) {
    return false;
  }

  let frequencyCounter1 = {};
  let frequencyCounter2 = {};
  for (let val of arr1) {
    frequencyCounter1[val] = frequencyCounter1 || 0 + 1;
    console.log(val, frequencyCounter1[val]);
  }
  for (let val of arr2) {
    frequencyCounter2[val] = frequencyCounter2 || 0 + 1;
    console.log(val, frequencyCounter2[val]);
  }
}

same([1, 2, 3], [4, 1, 9]); //true
same([1, 2, 1], [4, 4, 1]); //false
