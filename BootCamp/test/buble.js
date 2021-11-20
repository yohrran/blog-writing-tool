const bubble = [5, 4, 3, 2, 1];

for (let i = 0; i < bubble.length; i++) {
  for (let j = 0; j < bubble.length - 1; j++) {
    if (bubble[i] < bubble[j]) {
      let swap = bubble[i];
      bubble[i] = bubble[j];
      bubble[j] = swap;
    }
  }
}
