function Car (owner) {
  this.owner = owner;
}

Car.prototype.soldTo = function (newOwner) {
  this.owner = newOwner;
};

function ElectricCar (owner) {
  Car.call(this, owner);
  this.power = 0;
};

ElectricCar.prototype = Object.create(Car.prototype);
ElectricCar.prototype.constructor = ElectricCar;

ElectricCar.prototype.recharge = function (time) {
  var that = this; // ec reference

  setTimeout(function () {
    that.power = Math.min((time / 100), 100)
  }, time);
};

function Truck (owner) {
  Car.call(this, owner);
}

Truck.prototype = Object.create(Car.prototype);
Truck.prototype.constructor = Truck;

Truck.prototype.tow = function (something) {
  console.log(`I am towing ${something}`);
};

var yohan = new Truck();
yohan.tow("hello")