'use strict';
//  import named

import myNewDefault, * as calcs from './mod.js';
console.log(calcs.sub(10, 6));
console.log(calcs.sum(10, 6));

console.log(myNewDefault());
