

// it introduce in 20015 es6 version
// let & const variable declare inside block cant accesd outside the block

{
    let x =1;

    const z = 12;
}    

//console.log(x);   // ReferenceError: x is not defined

//console.log(z);   z is not defined


// var has global scope it can access anywhere


{
    var a = 1;
}

console.log(a);  //1


// let & const can not redeclare in same scope


{
    const z1 = 2;

   // const z1 = 3;
}

 z1 = 31;    // we can redeclare outside of block

console.log(z1);      


// but we can redeclare var inside same block as well as outside block

{

    var s = "dp";

    var s = "kp";
}

console.log(s);  // kp



// we declare same variable name outside block of let & const
// we reassign let variable to same variabel name but type is must be different

let p = 90;

 p ="swarup";   //swarup

 const c1 = 34;

{
    let q =12;

    const p = 9;
}

// c1 = "abc"; Assignment to constant variable.   cant be reassign from outside block

q= "kaka";

p = "papa";

console.log(c1);


console.log(p);  // papa  assign value to different type
console.log(q);
console.log(p);

// redeclare variable of same name of diff. type not allowed

// var x = 11;
// let x = 10;
//console.log(x);SyntaxError: Identifier 'x' has already been declared


// const variable cant be reassign & it must be declare

const c = 1.1;

//c = "rrr";

//console.log(c);   //TypeError: Assignment to constant variable.


//but we can do for let variable reassign


 let l = 3;

 l=5;
 console.log(l);  //5