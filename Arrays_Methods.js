


// Add element in array 

let arr = [3,4,5,6];

// 1. push() - add element at end of array

arr.push(8);

console.log(`use push(val) to add`,arr);

//2. unshift() - add element at start of array

arr.unshift(1);

console.log('use unshift(val) to add ',arr);



// to remove element from array

// pop() - remove element from end of array

arr.pop();

console.log(`use pop() to remove last element`, arr);


// shift() - remove element from start of array

arr.shift();
console.log(`use shift() to remove first element`, arr);





// splice() -   Work  1. remove element from specific index
//    2. replace element at specific index 
//  3. add element at specific index

//syntax  splice(startIndex , noOfElementToRemove, valueToAdd)   we can insert multiple values
let arr1 = [1,2,3,4,5,6];

// remove element from specific index  index 3

arr1.splice(3 , 1);

console.log(`use splice(index , no of element) to remove`, arr1);

arr.splice(1,0);
console.log(arr1);




// replace element at specific index
arr1.splice(2,1,4);

console.log(`use splice( startindex, no.of element , value ), to replace `, arr1);










