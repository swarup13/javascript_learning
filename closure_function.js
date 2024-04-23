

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