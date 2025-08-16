

// this keyword refers to the context in which function is called.
//the value depends how & where the function is called 

// 1. In global context
//console.log(this); // window object


// 2. Inside a function
function myFunction() {
  console.log(this);
}

//myFunction(); // window object


//3. inside object it refers to the object itself

let obj = {

    name : "swarup",
    n: "one",

    getName : function(){
         
         return this.n;
         
    }
}


console.log(obj.getName());


//4 for arrow function it does not bind this keyword insted it takes value from lexical scope

let o1 = {

     address: 'pune',

     getAddress : ()=>{
        return this.address;
     }
}

console.log(o1.getAddress()); // undefined
