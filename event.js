'use strict';

const btn = document.querySelector('#counter');
let counter = 0;
btn.addEventListener('click', () => {
  console.log('counter', counter);
  counter++;
});
function simple() {
  console.log('second addEventListener');
}
btn.addEventListener('click', simple);
btn.removeEventListener('click', simple);
document.addEventListener('DOMContentLoaded', () => {
  console.log('Dom content loaded');
});

console.log('loaded first');

const searchInput = document.querySelector('#search-id');

function objectHandler(event) {
  // console.log(this);
  console.log(event.target.value);
}

searchInput.addEventListener('change', objectHandler);

document.body.addEventListener(
  'click',
  () => {
    console.log('body capturing');
  },
  true,
);
btn.addEventListener(
  'click',
  () => {
    console.log('You clicked me');
  },
  true,
);

document.getElementById('listItem').addEventListener('click', (event) => {
  if (event.target.tagName === 'LI') {
    console.log(event.target.textContent);
    console.log(event.target);
  }
});

document.querySelector('.form-group').addEventListener('click', (event) => {
  console.log(event.target.tagName);
  if (event.target.tagName === 'INPUT') {
    // event.stopPropagation();
    document.querySelector('#search-id').style.cssText =
      'border:20px solid red';
  }
});

let current;
const section = document.querySelector('.section');
section.addEventListener('click', (e) => {
  e.stopPropagation();
  const currentItem = e.target.parentElement;

  const currentAnswer = currentItem.querySelector('.answer');
  const allAnswers = document.querySelectorAll('.show');
  allAnswers.forEach((answer) => {
    console.log(answer);
    answer.classList.remove('show');
  });
  currentAnswer.classList.toggle('show');
});

document.addEventListener('click', removeDisplay);

function removeDisplay() {
  const allAnswers = document.querySelectorAll('.answer.show');
  allAnswers.forEach((answer) => {
    console.log(answer);
    answer.classList.remove('show');
  });
}

const template = document.querySelector('#template-id');
const clone = template.content.cloneNode(true);
const card = clone.querySelector('.card');

console.log(card.firstElementChild);
