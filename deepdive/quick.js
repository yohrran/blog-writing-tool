//선택, 버블, 삽입 정렬은 시간복잡도는 O(N^2)이다.
//퀵 정렬은 대표적으로 분할정복 알고리즘을 사용해서 평균 속도가 O(N* logN)이다. logN은 작은 값이다.
//처음은 어려운 알고리즘이다

let arr = [3, 10, 1, 5, 6, 8, 7, 9, 2, 4];
//특정한 값을 기준으로 큰 숫자와 작은 숫자를 서료 교환한다.
//기준 값 피벗이라고 하는데, 오른쪽 왼쪽으로 나눈다.

//가장 앞에 있는 숫자를 피벗값으로 정한다
//왼쪽에서 오른쪽으로 이동하면서 큰 값을 찾는다, 오른쪽에서 왼쪽으로 이동하며 작은 값을 찾는데
//왼큰오작
//10은 3보다 크고, 4는 작지 않다 그러면 한 칸 이동 2는 3보다 작다 서로 교환
// let arr = [3, 2, 1, 5, 6, 8, 7, 9, 10, 4]; 반복
// 그럼 왼쪽부터는 3 보다 크지만 오른쪽에서는 3보다 작은 값인 1을 발견하지만
//5보다 작은 인덱스에 있고 엇갈린다. 그럼 이때 작은 값인 1과 3과 바꿔준다
// let arr = [1, 2, 3, 5, 6, 8, 7, 9, 10, 4]; 3까지 정렬은 완료
//그랬을 때 3의 왼쪽은 작고, 오른쪽은 큰 값으로 나뉜다.
//그럼 1부터 다시..2..3...5로 반복
// 100만개의 데이터도 빠르게 정렬을 수행할 수 있다.

// function quickSort(array) {
//   if (array.length < 2) {
//     return array;
//   }

//   const pivot = [array[0]];
//   const left = [];
//   const right = [];

//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < pivot) {
//       left.push(array[i]);
//     } else if (array[i] > pivot) {
//       right.push(array[i]);
//     } else {
//       pivot.push(array[i]);
//     }
//   }
//   return quickSort(left).concat(pivot, quickSort(right));
// }

// quickSort([5, 1, 3, 7, 9]);

// 위의 방법은 메모리 공간의 낭비가 심하기 때문에

// in Place 방법을 사용한다
// 정렬되지 않은 데이터에서 가운데 원소를 pivot으로 설정하고 가장 왼쪽 요소와 가장 오른쪽 요소가 시작점이다.
//가장 왼쪽부터 값을 pivot과 비교하여 큰 값이 나타날 때까지 칸을 오른쪽으로 이동한다.
//가장 오른쪽부터 값을 pivot과 비교하여 pivot보다 작은 값이 나타날 때까지 칸을 왼쪽으로 이동한다
//pivot보다 큰 왼 쪽 값과 pivot보다 작은 오른 쪽 값을 서로 교환한다

//왼쪽 인덱스가 오른쪽 인덱스보다 커지면 이동을 멈추고 그 자리에서 두 배열로 갈라서, 각 배열에 위와 같은 방식으로
//재귀를 호출하여 정렬한다.
//이 방법은 추가적인 공간을 필요로 하지 않기 때문에 메모리 공간이 절약되지만 중복값의 위치를 바꿀 수 있으므로
//unstalbe한 정렬 방법이다.

const swap = function (array, front, back) {
  const temp = array[front];
  array[front] = array[back];
  array[back] = temp;
};

function hoarePartition(array, start, end) {
  const pivot = array[Math.floor((start + end) / 2)];
  //중간지점을 찾아주는 변수
  console.log(array, array[start], array[end], pivot);

  while (start <= end) {
    while (array[start] < pivot) {
      //피벗값보다 작다면 오른쪽으로 ++해주다가 값이 크다면 그곳에서 멈춘다.
      start++;
    }
    while (array[end] > pivot) {
      //위에서 피벗값보다 큰 값이 있는 상태에서 피벗값보다 크다면 왼쪽으로 --해주다가 값이 작다면 그곳에서 멈춘다.
      end--;
    }

    if (start <= end) {
      //혹시 start가 end를 지나치지 않았는지 한 번 더 검사
      //위에서 피벗값보다 큰값과 작은값을 찾았다 그 두 개의 값을 스왑해준다.
      swap(array, start, end);
      start++;
      end--;
    }
  }
  console.log(array[start]);
  return start;
  //start가 end를 지나칠 때까지 반복하다가 새로 나눌 오른쪽파티션의 첫 번째 값이 들어간다
}

function qucikSorts(array, start = 0, end = array.length - 1) {
  //재귀함수식으로 구현, start는 처음, end는 마지막
  if (start >= end) {
    return;
  }

  let borderIndex = hoarePartition(array, start, end);
  //재귀가 시작되면 받을 파티션을 구현
  qucikSorts(array, start, borderIndex - 1); //border왼쪽부분
  qucikSorts(array, borderIndex, end); //border오른쪽부분

  return array;
}

const arrr = [10, 9, 1, 2, 4, 6, 5, 7, 8, 3];
const result2 = qucikSorts(arrr);

console.log(result2);
