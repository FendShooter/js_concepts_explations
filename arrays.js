'use strict';
console.log('Array Master Course');
// Index = array length - 1
const mixedArray = [100, true, 'TapaScript', {}];
console.log(mixedArray.length);

// Creating an array

const salad = ['🍅', '🍄', '🥦', '🥒', '🌽', '🥕', '🥑'];

function Car(model) {
  this.model = model;
}

const bmwCar = new Car('X7');

// console.log(bmwCar instanceof Car);

for (let i = 0; i < salad.length; i++) {
  const element = salad[i];
  console.log(`element at index ${i} is ${salad[i]}`);
}

const shiftReturn = salad.shift();

console.log(shiftReturn);
console.log(salad);

//  copy

const copySalad = salad.slice(1, salad.length);

// JOINED

const joined = salad.join(' --- ');

[].join('');

const artists = [
  'John white Abbott',
  'Leonardo da Vinci',
  'Charles Aubry',
  'Anna Atkins',
  'Barent Avercamp',
];

const moreNumber = [10, 52, 96, 41, 1, 9, 8, 2, 3, 150];

console.log(moreNumber.sort((a, b) => b - a));
console.log(artists.sort((a, b) => (a === b ? 0 : a > b ? -1 : 1)));

//  SPLICE

const names = ['tom', 'alex', 'jimmy', 'carlos'];

const spliceName = names.splice(2, 2);
console.log(spliceName);
console.log(names);

{
  const names = ['tom', 'alex', 'jimmy', 'carlos'];
  const returnedReserved = names.toReversed();
  console.log(returnedReserved);
}

{
  // const copyWithin = names.copyWithin(0, 2);
  // console.log(copyWithin);
  const moreNumber = [10, 52, 96, 41, 1, 9, 8, 2, 3, 150];

  moreNumber.copyWithin(0, 3);
}

//  flat
{
  const arr = [0, 1, [2, [3, [4, 5]]]];
  arr.flat(Infinity);
}

const employees = [
  {
    id: 1,
    firstName: 'Jane',
    lastName: 'Doe',
    title: 'Software Engineer',
    department: 'Engineering',
    email: 'jane.doe@company.com',
    isActive: true,
  },
  {
    id: 2,
    firstName: 'Mark',
    lastName: 'Lee',
    title: 'Product Manager',
    department: 'Product',
    email: 'mark.lee@company.com',
    isActive: true,
  },
  {
    id: 3,
    firstName: 'Aisha',
    lastName: 'Khan',
    title: 'HR Specialist',
    department: 'Human Resources',
    email: 'aisha.khan@company.com',
    isActive: true,
  },
  {
    id: 4,
    firstName: 'Carlos',
    lastName: 'Santos',
    title: 'Accountant',
    department: 'Finance',
    email: 'carlos.santos@company.com',
    isActive: false,
  },
];

const values = Object.groupBy(employees, ({isActive}) => isActive);

console.log(values);

{
  const values = employees.toSpliced(0, 1, {id: 8});
  console.log(values);
  console.log(employees);
}

const arr_like = document.getElementsByTagName('li');

console.log(arr_like);

Array.isArray(arr_like);

const customers = [
  {
    id: 'cus_1001',
    firstName: 'Ava',
    lastName: 'Johnson',
    age: 31,
    spend: 500,
    email: 'ava.johnson@example.com',
    phone: '+1-415-555-0123',
    status: 'active',
    createdAt: '2025-11-03T14:22:10Z',
    tags: ['vip', 'newsletter'],
    address: {
      line1: '123 Market St',
      line2: 'Apt 5B',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94103',
      country: 'US',
    },
    preferences: {
      marketingOptIn: true,
      preferredChannel: 'email',
      language: 'en',
    },
    loyalty: {tier: 'gold', points: 2840},
  },
  {
    id: 'cus_1002',
    firstName: 'Noah',
    lastName: 'Kim',
    age: 27,
    spend: 100,

    email: 'noah.kim@example.com',
    phone: '+1-312-555-0188',
    status: 'active',
    createdAt: '2025-10-14T09:05:41Z',
    tags: ['wholesale'],
    address: {
      line1: '44 W Lake St',
      line2: null,
      city: 'Chicago',
      state: 'IL',
      postalCode: '60601',
      country: 'US',
    },
    preferences: {
      marketingOptIn: false,
      preferredChannel: 'sms',
      language: 'en',
    },
    loyalty: {tier: 'silver', points: 760},
  },
  {
    id: 'cus_1003',
    firstName: 'Mia',
    lastName: 'Patel',
    age: 42,
    spend: 150,

    email: 'mia.patel@example.com',
    phone: '+1-646-555-0109',
    status: 'inactive',
    createdAt: '2024-12-22T18:40:00Z',
    tags: ['returning'],
    address: {
      line1: '9 E 29th St',
      line2: 'Floor 10',
      city: 'New York',
      state: 'NY',
      postalCode: '10016',
      country: 'US',
    },
    preferences: {
      marketingOptIn: true,
      preferredChannel: 'push',
      language: 'en',
    },
    loyalty: {tier: 'bronze', points: 120},
  },
  {
    id: 'cus_1004',
    firstName: 'Ethan',
    lastName: 'Garcia',
    age: 36,
    spend: 600,

    email: 'ethan.garcia@example.com',
    phone: '+1-206-555-0175',
    status: 'active',
    createdAt: '2025-08-01T12:11:33Z',
    tags: ['b2b', 'priority-support'],
    address: {
      line1: '500 Pine St',
      line2: 'Suite 200',
      city: 'Seattle',
      state: 'WA',
      postalCode: '98101',
      country: 'US',
    },
    preferences: {
      marketingOptIn: false,
      preferredChannel: 'email',
      language: 'en',
    },
    loyalty: {tier: 'platinum', points: 11250},
  },
  {
    id: 'cus_1005',
    firstName: 'Sophia',
    lastName: 'Nguyen',
    age: 24,
    spend: 500,

    email: 'sophia.nguyen@example.com',
    phone: '+1-512-555-0134',
    status: 'pending',
    createdAt: '2025-12-05T20:02:19Z',
    tags: [],
    address: {
      line1: '701 Congress Ave',
      line2: null,
      city: 'Austin',
      state: 'TX',
      postalCode: '78701',
      country: 'US',
    },
    preferences: {
      marketingOptIn: true,
      preferredChannel: 'email',
      language: 'en',
    },
    loyalty: {tier: 'none', points: 0},
  },
];

// filter

const filterResult = customers.filter(({age}) => age > 40);

console.log(filterResult);

const customerWithName = customers.map((customer) => {
  customer['full_name'] = `${customer.firstName} ${customer.lastName}`;
  return customer;
});

console.log(customerWithName);

const totalSpent = customers.reduce((acc, cur) => {
  return (acc += cur.spend);
}, 0);

console.log(totalSpent);
console.log(Object.entries(customers[0]));

const arr = [1, 2, 3, 4, 5, 6, 7].entries();

for (const [value, prop] of arr) {
  console.log(value);
  console.log(prop);
}
