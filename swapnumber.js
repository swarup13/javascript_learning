

// swaping number using third vari.


let a = 2;
let b = 3;
let c;

c = a;
a = b;
b = c;

console.log(a);   // 3
console.log(b);   // 2



// without using third vari.

let x = 23;
let y= 45;

x = x + y;    // 68

y = x - y;    // 23

x = x - y;    // 45

console.log(x);  // 45
console.log(y);  // 23



// check diff. bet  ==   &   === operator


   let d = 4;
   let e = '4';

   console.log(typeof(d));
   console.log(typeof(e));
   console.log( d == e);     // true


   console.log(typeof(d));
   console.log(typeof(d));
   console.log( d === e);    // false