// 'use strict';

let name;
console.log('printing my:', name);

name = 'Isabel';

console.log(name);

// var location = 'localhost:5500';

function toDo() {
  var task = 'learning Js in 40 js';
  console.log(task);
}

toDo();

// console.log(task);

if (true) {
  let tasks = 'learning Js in 40 js';
}
// console.log(tasks);

// closures

function player() {
  let credit = 100;
  return {
    freeTiers: () => {
      credit--;
      console.log(credit);
    },
    addCredit: (amount) => {
      credit += amount;
    },
  };
}

const subscriber = player();

subscriber.freeTiers();
subscriber.freeTiers();
subscriber.addCredit(50);
subscriber.freeTiers();

const person = {
  name: 'Pat',
  age: 42,
  isMarried: true,
};

person['fav food'] = 'Bacalao';

console.log(person['fav food']);

function Car(name, model) {
  this.name = name;
  this.model = model;
}

const bmwCar = new Car('bmw', 'x7');

console.log(bmwCar);

const employee = {
  id: 4645454,
  name: 'Joe',
  job: 'IT',
  salary: undefined,
};

for (let key in employee) {
  // console.log(key);
  const element = employee[key];
  console.log(element);
  // console.log(employee[key]);
}

console.log(Object.values(employee));

const fruit = {name: 'mango'};
const OneMoreFruit = {name: 'mango'};

console.log(fruit !== OneMoreFruit);

const copy = {
  a: 1,
  b: {c: 2},
};

const copy3 = Object.assign({}, copy);
const copy2 = structuredClone(copy);
copy2.b.c = 300;
console.log(copy);
console.log(copy2);

//  Object dot entries

const myObj = {
  a: 'TapaScript',
  b: 32,
};

const myArr = Object.entries(myObj);
console.log(myArr);

// const result = Object.fromEntries(myArr);
const result = new Map(myArr);

console.log(result);

const student = {
  id: 101,
  firstName: 'Alex',
  lastName: 'Rivera',
  age: 20,
  major: 'Computer Science',
  gpa: 3.8,
  isEnrolled: true,
  courses: ['Intro to Java', 'Data Structures', 'Calculus II'],
  address: {
    city: 'nyc',
    zipCode: 10467,
  },
};

// Object freeze

// Object.freeze(student);
// Object.seal(student);

// student.courses = '';

// const shalloClone = Object.assign({}, student);

const shalloClone = structuredClone(student);

shalloClone.address.city = 'california';
console.log(shalloClone);

console.log(student);

//  Destructuring Object

const {
  id: cal,
  address: {city: pop},
  meal = 'bread',
} = student;

console.log(pop, cal, meal);

const moreStudents = [
  {
    name: 'will',
    grade: 'A',
  },
  {
    name: 'bob',
    grade: 'A+',
  },
  {
    name: 'Tom',
    grade: 'C',
  },
  {
    name: 'Jeff',
    grade: 'D',
  },
];

for (const {name, grade: drop} of moreStudents) {
  console.log(name, drop);
}

const employees = {
  salary: {
    bonus: 300,
  },
};

const names = employees.depart && employees.depart.name;

console.log(names);

const resultValues = Object.entries(student);
console.log(resultValues);

const convertBack = Object.fromEntries(resultValues);
convertBack.demo = 'pass';
console.log(convertBack);

const tom = {
  name: 'tom',
  age: 7,
};
const jerry = {
  name: 'jerry',
  age: 3,
};

function greetMe(obj) {
  obj.logMessage = function () {
    console.log(`${this.name} is ${this.age}years old`);
  };
}

greetMe(tom);
tom.logMessage();

function sayName() {
  console.log('this inside a function', this);
  return function () {
    console.log('this inner a function', this);
  };
}

const outerResult = sayName();
outerResult();

const food = {
  name: 'mango',
  color: 'yellow',
  desc: function () {
    return () => console.log(this.name, this.color);
  },
};

food.desc();

const likes = function (hobby1, hobby2) {
  console.log(`i have ${hobby1} and ${hobby2}`);
};

const user = {
  name: 'Joe',
};

likes.call(user, 'running', 'lifting');

const obj = {
  name: 'John',
  greet: function () {
    console.log(`hello, ${this.name} !`);
  },
};

const greetFn = obj.greet;

greetFn.call(obj);
