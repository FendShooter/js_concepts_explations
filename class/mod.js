'use strict';

export default class Loader {
  constructor() {
    this.search = document.querySelector('.search');
    this.counter = document.querySelector('#count');
    this.count = 0;
  }
  getInfo() {
    this.search.addEventListener('input', function (event) {
      console.log(this.value);
      const letter = this.value.split('');
      new Loader().addCount(letter.length);
    });
  }

  addCount(value) {
    this.counter.innerHTML = '';
    this.counter.innerHTML += value;
  }
}

// export default Loader;
