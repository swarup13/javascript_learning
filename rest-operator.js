

// denote with     ...variableName


//used in normal function , arrow function  within function parameter,  and array , object destructuring



function sum(...arg){

  var ans = arg.reduce((start , end )=>{

         return start + end
    },0)

     
    return ans;
}


console.log(sum(1,2,3,4,5,6,7,8,9,10)); // 55



let res = (f1,...name)=>{

    return `${f1} ${name.join(', ')} `;
}

console.log(res('Hi', 'Swarup', 'shreyas','How are you?')) // Hi Swarup, shreyas, How are you? 


