//asynchronus in js



//1 .lexical scoping

// access of parent functions and global variable given to inner function
// but vice versa not possible
//i.e inner function variable cant access by parent function



let a = "hi there";  //global scope

const first_fun = () =>{    // parent fun.

     let b = "hows going .."

     const second_fun = ()=>{    //child fun

        let c = "very well ! thankk u ."

         console.log(c);
        console.log(a+b+c); // inner fun. can access ouet fun. variable
     }

     second_fun();  //call kela 
}

//  console.log(a);  //hi there

 first_fun();  // we must call ff to execute sec.fun

//console.log(a+b+c);  // b is not defined

//console.log(a+c);  //c is not defined





// 2. asynchronus js


// function paralaley running with another function

//at a time multiple task done

function f2(){

     setTimeout(() =>{
 
            console.log("1st time f2 is called");        
     } , 3000);

}

function f1(){

    console.log("1time f1 called");

    f2();

    console.log("2nd time f1 is called");
}


// call

f1();