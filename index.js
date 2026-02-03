'use strict';

const userChoice = prompt(
  'Enter Rock, Paper, or Scissors',
  'paper'
).toLowerCase();
// const chooses = ['rock', 'paper', 'scissors'];

const randomNumber = Math.floor(Math.random() * 3) + 1;
let computerChoice;
console.log(randomNumber);
if (randomNumber === 1) {
  computerChoice = 'rock';
} else if (randomNumber === 2) {
  computerChoice = 'paper';
}
if (randomNumber === 3) {
  computerChoice = 'scissors';
}

if (
  (userChoice === 'rock' && computerChoice === 'scissors') ||
  (userChoice === 'paper' && computerChoice === 'rock') ||
  (userChoice === 'scissors' && computerChoice === 'paper')
) {
  console.log('User wins, Yaah');
  console.log(userChoice, computerChoice);
} else if (userChoice === computerChoice) {
  console.log('Draw');
  console.log(userChoice, computerChoice);
} else if (
  (userChoice === 'rock' && computerChoice === 'paper') ||
  (userChoice === 'paper' && computerChoice === 'scissors') ||
  (userChoice === 'scissors' && computerChoice === 'rock')
) {
  console.log('computer wins');
  console.log(userChoice, computerChoice);
}

const hello = function greet(name) {
  return `hello ${name}`;
};

const result = hello;

console.log(result('patrick'));

const person = {
  name: 'doe',
};

person = {};

console.log(person);
