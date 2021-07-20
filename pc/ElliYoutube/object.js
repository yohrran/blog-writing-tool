const ellie = { name: "ellie", age: 4 };

ellie.hasJob = true; //동적이다. 왜냐 뒤 늦게 추가가 가능하기에
delete ellie.hasJob; //삭제도 가능하다

//obj = {key: value}
console.log(ellie);

// 2. computed properties
console.log(ellie.name); // . 또는 배열처럼 접근 가능 주의해야할 점은 string타입이기에 ''감싸줘야한다.
console.log(ellie["name"]);
ellie["hasjob"] = true;
console.log(ellie.hasjob);

// 3. Property value shorthand
//동일한 키와 값을 반복이 아니라 함수를 이용해 중복된 값을 제거할 수 있다.
const person1 = { name: "bob", age: 2 };
const person2 = new Person("yohan", 3);
console.log(person2.name);

//4. constuctor function
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// 5. in operator: property existence check (key in obj)
console.log("name" in ellie); //ellie의 값이 있는지 없는지 true, false
console.log("age" in ellie);
console.log("random" in ellie);

// 6. for..in vs for..of
//for (key in obj)
console.clear();
for (key in ellie) {
  //키들이 돌면서 키를 불러온다.
  console.log(key);
}

//for (value of iterable) 배열과 같다.

const array = [1, 2, 3, 4];
for (let i = 0; i < array.length; i++) {
  console.log(array[i]);
}

for (value of array) {
  //위와 같다. of 는 배열의 안을 알 수 있다.
  console.log(value);
}

// 7.Fun clonsig
//object.assign(dest, [obj1, obj2 ...])

const user = { name: "ellie", age: "20" };
const user2 = user;
user2.name = "coder";
console.log(user);

//old way
const user3 = {};
for (key in user) {
  user3[key] = user[key];
}

console.log(user3);
const user4 = {};
Object.assign(user4, user); //assign(컨트롤 v, 컨트롤 c)
console.log(user4);
