const myTableSize = 23;
const myHashTable = [];

const getSaveHash = (value) => value % myTableSize;

const getStepHash = (value) => 17 - (value % 17);

const setValue = (value) => {
  let index = getSaveHash(value);
  let targetValue = myHashTable[index];
  while (true) {
    if (!targetValue) {
      myHashTable[index] = value;
      console.log(`${index}번 인덱스에 ${value} 저장!`);
      return;
    } else if (myHashTable.length >= myTableSize) {
      console.log("풀방입니당");
      return;
    } else {
      console.log(`${index}번 인덱스에 ${value} 저장하려다 충돌 발생!!@!@`);
      index += getStepHash(value);
      index = index > myHashTable ? (index = myTableSize) : index;
      targetValue = myHashTable[index];
    }
  }
};

console.log(setValue(1991));
console.log(setValue(1));
console.log(setValue(13));
