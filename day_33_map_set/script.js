'use script';

//  first method to add data to a map
const map = new Map([
  ['age', 42],
  ['name', 'kodjo'],
  ['profession', 'it'],
]);
console.log(map);

//  second method to add data to a map  set(key, value)

const map2 = new Map();

map2.set('value3', 'deno');
map2.set(365, []);
map2.set('value1', {});
map2.set('value2', true);

console.log(map2);

const newValue = map2.get('value9');

console.log(newValue);

console.log(map2.size);

console.log(map2.has(365));

const ageMap = new Map([
  ['Jack', 20],
  ['Alan', 30],
  ['Bill', 35],
]);

ageMap.set('Sam', 32);

console.log(ageMap);

// console.log(Object.keys(ageMap));

for (const [key, value] of ageMap.entries()) {
  console.log(key);
  console.log(value);
}

//  convert Object to Map

const address = {
  tapas: 'bangalore',
  james: 'Huston',
  selva: 'Srilanka',
};

const addressMap = new Map(Object.entries(address));
console.log(addressMap);

//  convert Map to object

const addressObj = Object.fromEntries(addressMap);
console.log(addressObj);

// convert Map to array

const toArray = [...ageMap];
console.log(toArray.flat());

//  JS SET

const set = new Set();
set.add('🥑');
set.add('🥕');
set.add('🌽');
set.add('🥦');
set.add('🥦');

console.log(set);

console.log(set.has('🥕'));

//  convert Set to an Array

// const newArr = [...set];
const newArr = Array.from(set);

console.log(newArr);

newArr.push('🥦');
console.log(newArr);

const convertToSet = new Set([...newArr]);

console.log(convertToSet);

// const map = new Map();
// map.set('name', 'Alice');

const weakMap = new WeakMap();
const obj = {};
weakMap.set(obj, 'secret');

console.log(weakMap);
