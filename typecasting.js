

// typeof operator return type of variable or expression


// converting String to Numbers we have Number()


let str = "10";

let s = Number(str)
console.log(s);       // 10
console.log(typeof(s));  // number

let z = 1;

let z1 = Number(z);

console.log(z1);        //1
console.log(typeof(z1)); // number

let a = "";

let b = Number(a);    // 0  for empty string convert to 0

console.log(b);
console.log(typeof(b));

let c = "don";

let d = Number(c);  //NaN  for string it give output as NaN not a number  but type is number

console.log(d);
console.log(typeof(d));  //number


// for float values - parseFloat()  & for integer value - parseInt()

let e = "9.3";

let f = parseFloat(e);  //9.3

console.log(f);
console.log(typeof(f));   // number


let g = "2";

let h = parseInt(g); //2

console.log(h);
console.log(typeof(h));  //number


// converting number to string - we have - String() or toString() both work same


let i = 90;
let j = String(i);  //90
console.log(j);
console.log(typeof(j));  // string


let k = 88 + 2;

let l = String(k);   //90

console.log(l);
console.log(typeof(l)); // string

let m = 8.4;

let n = (m).toString();

console.log(n);
console.log(typeof(n));

let v = 99;

let x = v.toString();

console.log(x);            // 99
console.log(typeof(x));      // string



// // convert date to number  - wehave - Number()

//   let o = new Date('13/04/1997');

//   console.log(o.getTime());
//   console.log(typeof(o));
 

 
 

// convert boolean to number
   let q = true;

   let r = Number(q);

   console.log(r);           // 1                          for false - 0
   console.log(typeof(r)); //number




   // convert boolean to String

   let t = false;

   let u = String(t);

   console.log(u);           //  false but type String
   console.log(typeof(u));   // String


   // automatic typecasting


   console.log(1 + "abc"); // 1abc  number + string = string

   console.log(1 + "");  //1

   console.log("abc" - 1); //NaN not a number

   console.log("abc" - "1");  //NaN  string - string = NaN

  console.log(3 - "1");  //2   number - string = number 

  console.log(true + true); //2

  console.log(false - true); // -1

  console.log( 4 + null);  // 4  null converted to 0

  console.log("9" * "9"); //81
   



