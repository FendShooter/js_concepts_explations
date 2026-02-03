'use strict';
const collections = document.getElementsByTagName('li');
const nodeLists = document.querySelectorAll('li');
console.log(nodeLists);
console.log(collections);

const classNameElem = document.getElementsByTagName('i');
console.log(classNameElem);

function highlight() {
  const para = document.querySelectorAll('p.info');
  para.forEach((item) => {
    item.style.cssText =
      'background:blue;padding:10px; color:white;font-size:1.8rem';
  });
}

const text = document.querySelector('.container');
// document.querySelector('.heading_h2').remove();

const heading_h1 = document.querySelector('[data-live]');
// heading_h1.setAttribute('data-live', 'off');
heading_h1.dataset.live = 'done';

console.log(heading_h1);

{
  const lists = document.querySelector('.lists');
  console.log(lists.children);
  console.log(lists.childNodes);
}

{
  const heading_elm = document.getElementById('something-id-2');

  console.log(heading_elm.previousSibling);
  console.log(heading_elm.nextElementSibling);

  console.log((heading_elm.style['background-color'] = 'green'));
}
