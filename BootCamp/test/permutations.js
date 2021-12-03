function getCombination (arr, selectNumber) {
  const results = [];

  if (selectNumber === 1) return arr.map((val) => [val]);

  arr.forEach((fixed, index, origin) => {
    const rest = origin.slice(index + 1);
    const combinations = getCombination(rest, selectNumber - 1);
    const attached = combinations.map((combination) => [fixed, ...combination]);

    results.push(...attached);
  })

  return results;
}

const example = [1,2,3,4];
const result = getCombination(example, 3);

console.log(result);