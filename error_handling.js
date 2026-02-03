'use strict';

const new_arr = new Array(5).fill('value');
console.log(new_arr);

// try {
//   abc;
// } catch (err) {
//   console.log('error message here');
//   console.log(err);
//   console.log(err.name);
// }

function calc(a, b) {
  try {
    if (b === 0) {
      throw new Error("B can't be equal to zero");
    }
  } catch (error) {
    console.log(error.message);
  }
}

calc(10, 0);

function validateForm(formData) {
  try {
    if (!formData.username) throw new Error('no username found');
    if (!formData.email.includes('@')) throw new Error('no valid email');
  } catch (error) {
    console.error('Validations issues Found', error.message);
    throw error;
  }
}

try {
  validateForm({username: 'patrick', email: 'mail'});
} catch (error) {
  console.log('showing error message for user creation', error.message);
}

function Error(name, message, code) {
  this.name = name;
  this.message = message;
  this.code = code;
}

const customError = new Error('ReferenceError');
