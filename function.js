

// syntax of function

// function function_name(para1 , para2 , ...){      parameter dosnt have datatype

//       // function body

//        return para1 * para2;  optional
// }

// console.log(function_name(1 ,2));  function call


function add(a ,b){

      console.log("Addition is"+ a+b);
}

add(1,2);


// How to declare function

// 1.  function declaration

// here hoisting is done automatically by jS 
// i.e first function stores in memory & then do other operation  so we write function below also after calling function

let sum = function1(2 , 4);

function function1(n1 , n2){   // fun. parameter

    return n1 * n2;
}


   // function call

//console.log(sum);  // 8

//console.log(function1(2, 4)); or directly call in print stmt.
// fun.arguments - are actual value passed to function


// 2. function expression  or Annonymous fun. 

// i.e without write function name store it in variable directly 

// after store it in variable the variable can use as method 

//console.log(multiplication(6 , 3)); fun. expression not support hoisting
let multiplication= function (a , b){

       // console.log(a * b);
      //return a * b;
}

// the function call it with variable name

   // multiplication(2,2);    //for log stmt directly call
//console.log(multiplication(6 , 3));  // for return stmt


// 3. nested function



    function addsquare( x , y){

           const sa = square(x);
           const sb = square(y);

           function square( num){

               return num * num;

           }

              
           return sa + sb  ;
   }                                              // square function has scope until here we cant calll outside this scope

   
  // console.log(square(2)); ReferenceError: square is not defined
// we can not call inner function


// we only call outside function outside of block
let res = addsquare(2 , 3);
//console.log("sum of squares ="+  res);


//advanced concept of function


//1. Arrow function

//it introduced in ECMS2015 es6 version allows to create function cleaner way to compared to regular method 

// syntax -            variable vari.name = (parameters) =>{
                                     
//                                           function body
//                                      }


//                                     console.log(vari.name(parameters)); 




      let subtraction = (a , b) =>{
            
               return a - b;      
      }


   //   console.log("subtraction is =" +subtraction(5 , 2));     //function call

      //other way


      let mul = (d1 , d2) => d1 * d2;           // for single expression here not use return stmt.
                                              // multiple stmt. {stmts.}
      
  //    console.log(mul(2, 9));


      //  callback function


      // call back function is function which passed as an argument to another function


      let calculation = (a, b , operation) =>{            //operation acts as a function


            return operation(a ,b);      // callback
      }


      // 1st way

       let res1 = calculation(5 , 5 , function operation (n1 ,n2) {     //this is how annonymus function call
        
            return n1 + n2 ;
      })

    //  console.log("Additiom ="+" " +res1);

        
      //2nd way  arrow function - directly write expression


      let division = (a, b) => a / b;

      let divResult = calculation(9 ,3 ,division); // fun. only pass not call division(9, 3)


    //  console.log(divResult);


   
      // self invoking function


      (function (){

            let s = "swarup";
            console.log(s);
      })();


     // arguments.length

//       let z=(a, b)=>{

//              return arguments.length;

//       }

//       let d1 = z(1, 2);

//       console.log(d1);

//      // console.log(z(3,5,5,6));




