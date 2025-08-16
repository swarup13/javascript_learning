
//in statically type language it give error

getName();    //my name is khan                  

console.log(x);  //undefined

//it will not give any error bca. of hoisting
//hoisting is phenomenon in Js where we can access variable & methods even before initialze it.

var x = 3;

function getName(){
    console.log("my name is khan");
}


// getName();                    //my name is khan

// console.log(x);                //3

console.log(getName);  
//here we not invoke fun . only console it
//it will print whole fun.



console.log("=================");
console.log(a);

let a = 1;


console.log(b);
const b = 2;
