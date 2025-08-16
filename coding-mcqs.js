//1.

let obj = {

    a :10,
    b : 20,
    a:30
}

console.log(obj);  //{ a: 30, b: 20 } for object for duplicate key the last value will be considered


//2.

console.log((typeof(NaN))); //number



//3.

//What will be the output of the following code snippet?

const example = ({ a, b, c }) => {
 console.log(a, b, c);
};


example(0, 1, 2);  //undefined undefined undefined

//so here come the concept of destructuring, we pass 3 ceparate values but  it accpets only one object as argument 
// so for that js assign undefined to a,b,c

//to want desired output we need to pass object as argument

//example({a:0, b:1, c:2})   //0 1 2
