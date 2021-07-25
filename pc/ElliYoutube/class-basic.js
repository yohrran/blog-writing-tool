class Counter {
  constructor(runEveryFiveYimes) {
    this.counter = 0;
    this.callback = runEveryFiveYimes;
  }

  increase() {
    this.counter++;
    console.log(this.counter);
    if (this.counter % 5 === 0) {
      this.callback(this.counter);
    }
  }
}

const coolCounter = new Counter(printSomething);

function printSomething(num) {
  console.log(`wow ${num}`);
}

function alertNum(num) {
  alert("wow! + num");
}
coolCounter.increase();
coolCounter.increase();
coolCounter.increase();
coolCounter.increase();
