'use strict';
// Await async
async function foo() {
  return Promise.resolve('Promise resolved...');
}

async function taclePromises() {
  const result = await foo();
  console.log(result);
}

taclePromises();
