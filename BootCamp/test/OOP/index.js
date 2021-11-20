function createLamp () {
  return {
    turnOn: function () {
      this.brightness = 100;
    },
    turnOff: function () {
      this.brightness = 0;
    },
    autoOnAndOff: function () {
      this.brightness = 100;

      setTimeout(() => {
        this.brightness = 0;
      }, 5000);
    }
  };
}

var lamp1 = createLamp();
var lamp2 = createLamp();

var lampPrototype = {
  turnOn: function () {
    this.brightness = 100;
  },
  turnOff: function () {
    this.brightness = 0;
  },
  autoOnAndOff: function () {
    this.brightness = 100;

    setTimeout(() => {
      this.brightness = 0;
    }, 5000);
  }
};

function createLamp () {
  return Object.create(lampPrototype);
}

var lamp1 = createLamp();
var lamp2 = createLamp();
var lamp3 = createLamp();
//In JavaScript, any function can return a new object
//When it's not a constructor function, it's called a "factory" function

function Lamp () {
  this.brightness = 0;
}
Lamp.prototype.turnOn = function () {
  this.brightness = 100;
};
Lamp.prototype.turnOff = function () {
  this.brightness = 0;
};
Lamp.prototype.autoOnAndOff = function () {
  var that = this;
  that.brightness = 100;
  setTimeout(function () {
    that.brightness = 0;
  }, 5000);
};

var lamp1 = new Lamp();
var lamp2 = new Lamp();
var lamp3 = new Lamp();