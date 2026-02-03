'use strict';
console.log('code start'); // synchronous
setTimeout(() => {
  console.log('middle of the code'); // asynchronous
}, 2500);
console.log('code end'); // synchronous

// callback

function fn(name, callback) {
  callback(name);
}

fn('junior', (name) => {
  console.log(`hello ${name}`);
});
