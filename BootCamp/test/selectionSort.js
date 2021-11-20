let arr = [6, 7, 9, 8, 5, 4, 3, 1, 2];

for (let i = 0; i < arr.length; i++) {
  let mini = i;
  for (let j = i; j < arr.length; j++) {
    if (arr[mini] > arr[j]) {
      mini = j;
    }
  }
  if (mini !== i) {
    let swap = arr[mini];
    arr[mini] = arr[i];
    arr[i] = swap;
  }
}
