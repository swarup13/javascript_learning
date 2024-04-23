// callbackk function


// fun. which passed as argument to another function is callback function



let add = (a, b) =>{

    return a + b;
}


function sub(c,d){

    return c - d;
}



let ans = (n1 , n2 , operator) =>{

    return operator(n1 , n2);
}


// method call

console.log(ans(3,2, sub)); //1

// sub , add acts as call back function