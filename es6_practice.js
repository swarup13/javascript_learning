

// 1. let keyword

// # it has block scope cant be access outside of block
{
     let a = 3;
}
//console.log(a);  // ReferenceError: a is not defined


// # it cant use before initialize bca. not support hoisting

// name = "swarup";
// let name ;

// console.log(name); //ReferenceError: Cannot access 'name' before initialization


// # Variables declared with let cannot be Redeclared in the same scope

{

    let x = 1;

     x = 3;  // we can reinitalize but not redeclared
//let x = 4
   //  console.log(x);
     
}

// we cant access outside bca. of block scope
//console.log(x);  // ReferenceError: x is not defined




// # if we want to redeclare then declare in different block

let c = 1;

{
    let c = 2;
    console.log(c);
    
}

{

     let c = 3;
     console.log(c);
     
}
console.log(c);



// 2. const keyword

// Variables defined with const cannot be Reassigned

{

     const v = "natu";

     v = "vella";

     console.log(v);  // TypeError: Assignment to constant variable.
     
}