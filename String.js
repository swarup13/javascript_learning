
// create string using single , double quote


let s = 'sham';

let s1 = "ram";

//console.log(s);
//console.log(s1);



// using String constructor


let s2 = new String("using constructor string object");

//console.log(s2);  //[String : 'output']


// String literal    `backtik sign`

let new1 = `using string literal ${s + s1}`;

//console.log(new1);



// multiline string using `backtik`


let mul = `this is
           multiline
           string example`;

           //console.log(mul);



 // basic operation on Strings

 // use length property to find length of string

let s3 = "apple";
 console.log(s3.length);
 

// concat two string using + operator

 let s4 = s1 + s2;
 console.log(s4);




 // use escape characters  --     \' for single quote
//              \" for double quote
//              \\ for back slash



const s5 = 'my  aim  is to learn "JS\" ';

console.log(s5);