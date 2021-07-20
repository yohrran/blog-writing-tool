//array

const arr = new Array();
const arr2 = [1, 2];

//Index position
const fruits = ["🍎", "🍌"];

console.log(fruits);
console.log(fruits.length);
console.log(fruits[fruits.length - 1]);

//3. looping over an array
for (let fruit of fruits) {
  console.log(fruit);
}

//for each
console.clear();
fruits.forEach((fruit) => console.log(fruit));

//4. Addition, delection, copy
// push :add an item to the end
// pop : remove an item to the end
// unshift : add an item to the start
// shift : remove an item to the start
fruits.push("🍒");
console.log(fruits);
fruits.pop();
console.log(fruits);

//splice : remove an item by index position

fruits.push("🥑");
console.log(fruits);
fruits.splice(1, 1); //시작할 인덱스, 삭제할 인덱스
console.log(fruits);
fruits.splice(1, 1, "🥭", "🍖");
console.log(fruits);

//combine two arrays
const fruits2 = ["1", "2"];
fruits.concat(fruits2);
console.log(fruits);

console.clear();

console.log(fruits.indexOf("🍎"));
