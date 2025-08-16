

function outer(){

    let count = 0;

    function inner(){

         count++;

         console.log(count);
    }

    return inner;
}


const closure = outer();

closure();   //1
closure();   //2 
closure();   //3
closure();   //4








//eg 2 

function out(v1){

      return function innerFunction(v2) {

         return `${v1} ${v2}`;
      };
}


let ans = out("hello");

console.log(ans("world")); // hello world


 