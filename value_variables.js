

var myName = "swarup";

console.log(myName);

var _myAge = "26";

console.log(_myAge);


var $myheight = "5.6";

console.log($myheight);


// varible declare in 4 ways 

// 1. automatically 

// they automatically declare when first use but good pratice to declare first before use.


x= 1;
y=2;
z= x + y;

console.log(z);


// 2. using var       var is keyword in jS


var a = 3; var b = 4 ;

var c = a + b;

console.log(c);


//3.  using let

let p = 2.3;
let q = 9.1;
console.log(p + q);
let r = p + q;
console.log(r);


//4. const

 const a1 = 3; const b1 = 2; 

 const c1 = a + b;  console.log(c1);


// for mixed varible
 const price1 = 5;
const price2 = 6;
let total = price1 + price2;

console.log(total);    //11   the value may be change


// when to use what

// 1. first always declare varible
// 2.values are constant  through out code then go for const. it added in 2015 
//3. always go for const when the type should not changed [array & Objects]
// 3. let keyword use when the value are not constant. it added in 2015
// 4. var is used only if u support older browsers. it uses upto 2015 





