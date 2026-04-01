'use strict';

// Javascript Class

class Phone {
  constructor() {
    this.brand = 'Juice';
  }
  make() {
    console.log(this.brand);
  }
}

const iphone = new Phone();
console.log(iphone);
iphone.make();

class Animal {
  constructor(name) {
    this.name = name;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    // setter works as validation
    if (value.includes('g')) {
      this._name = newVal;
    }
    this._name = value;
  }
  one = function () {
    console.log('not prototypes');
  };

  two() {
    console.log('is a prototypes');
  }
}

const animal = new Animal('apple');
console.log(animal.name);

//  Static method

class User {
  constructor(name, email) {
    this.name = name;
  }
  getName() {
    return `my name is ${this.name}`;
  }
  static isValidEmail(email) {
    if (email.includes('@') && email.includes('.')) {
      return email;
    }
    return `Incorrect email`;
  }
}

console.log(User.isValidEmail('gildryx8@gmail.com'));

//  Public & Private methods

class WashingMachine {
  constructor(brand) {
    this.brand = brand;
  }
  start() {
    this.#spin();
    this.#wash();
    this.#drain();
  }
  stop() {
    this.#stopAllProcess();
  }
  #spin() {
    console.log('spinning');
  }
  #wash() {
    console.log('washing...');
  }
  #drain() {
    console.log('draining...');
  }
  #stopAllProcess() {
    console.log('stopping all...');
  }
}

const lg = new WashingMachine('LG');

console.log(lg);

//  Composition

class Engine {
  startEngine() {
    console.log('starting $Engine');
  }
}

class Car {
  constructor() {
    this.engine = new Engine();
  }
  startCar() {
    this.engine.startEngine();
  }
}

class BuildCode {
  firstName() {
    console.log('your name here');
  }
}

const buildCode = new BuildCode();
console.log(buildCode);

class One {
  #first() {
    console.log('first class ');
  }
}
class Two {
  #second() {
    return `second class`;
  }
}
class Three extends One {
  #one;
  third() {
    console.log('third class ');
  }
  sum() {}
}

const three = new Three();

console.log(three);

class Name {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.status = false;
  }
}

class Bio extends Name {
  constructor(firstName, age) {
    super(firstName, age);
    console.log(this);
  }
}

const myBio = new Bio('Ben', 28);

// console.log(myBio);

class Names {
  // Create a private class field data:
  #myName = 'Oluwatobi';

  // Create a publicly available method:
  showMyName() {
    return this.#myName;
  }

  // Create another publicly available method:
  updateMyName(value) {
    this.#myName = value;
  }
}

// Create a new object instance:
const bio = new Names();

// Check the instance's data value:
// console.log(bio.updateMyName('chap Stick'));

class BirthDay {
  #currentYear = 2026;
  constructor(age) {
    this.age = age;
  }
  get birthYear() {
    return this.#currentYear - this.age;
  }
  set birthYear(age) {
    if (typeof age !== 'number' || age > 90) {
      return 'not valid age';
    }
    this.age = age;
  }
}
const myYear = new BirthDay(1200);
console.log(myYear.__proto__);
console.log(myYear.birthYear);

function Person(name, age) {
  this.name = name;
  this.age = age;
  this.greet = () => {
    console.log(this.name);
  };
  this.salutation = function () {
    return true;
  };
}
// Person.prototype.salutation = function () {
//   return true;
// };
const person = new Person('pato', 36);

console.log(person);
console.log(person.greet());
const user = {
  name: 'bob',
  ['magic-number']: function () {
    return Math.floor(Math.random() * 10 + 1);
  },
};

console.log(user['magic-number']());
