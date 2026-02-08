'use strict';

let promise = new Promise(function (resolve, reject) {
  //  a promise can only have one execution function
  resolve('Promise resolved');
  // reject('Promise rejected');
});
// .then handler
// promise
//   .then((result) => result + 1)
//   .then((result) => console.log(result))
//   .catch((error) => console.log(error));

const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('promise 1 done!');
  }, 2000);
});
const promise2 = new Promise((resolve, reject) => {
  resolve('promise 2 done!');
});
const promise3 = new Promise((resolve, reject) => {
  // resolve('promise 3 done!');
  reject('promise 3 rejected!');
});

//  PROMISE ALL : All the promise must resolved
// const promiseAll = Promise.all([promise1, promise2, promise3]);
const promiseAll = Promise.allSettled([promise1, promise2, promise3]);

promiseAll
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });

const promFunc = () => {
  return Promise.resolve('Promise resolved...');
};

promFunc()
  .then((result) => result)
  .then((result) => console.log(result + 1));
