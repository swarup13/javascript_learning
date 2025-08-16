

const products = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 700 },

    { id: 2, name: 'Chair', category: 'Furniture', price: 120 },

    { id: 3, name: 'Headphones', category: 'Electronics', price: 150 },

    { id: 4, name: 'Notebook', category: 'Stationery', price: 5 },

    { id: 5, name: 'Table', category: 'Furniture', price: 300 }
  ];
  

  //get the name of products

  // 1 way to get the name of products
  products.forEach((product) => {
    console.log(product.name);
  })


// main difference bet.
//   forEach() does not return a new array — it just runs code.

// map() returns a new array of results.
//so i.e we have to store in different variable to get the result   
 
const res  = products.map((pr)=> pr.name);
console.log(res);
console.log('Array Ceparatly');

res.forEach((r1) =>{
    console.log(r1);
})


//change the price to  300 of id 2

//here we tranform data so use map

//spread operator -   Use Case where we use	Reason ->
// Copy an object or array we create duplicates of the original data
// Modify only one value	
// Merge two objects or arrays
const change = products.map((p) =>{
    if(p.id ===2){
        return {...p, price: 300, name : 'bottle'}
         // spread operator to copy the object and change the price
    }else{
        return p;
    }
})
console.log(change);



//get all items whose price is greater than 100
console.log('Items whose price is greater than 100');

const item = products.filter((f) =>{
    // console.log(f);
    //  return f.price > 100
    if(f.price > 100){
        return {...f};
    }
;    
})
console.log(item);


//if i want to get only id, category whose price more than 200
console.log('Items whose price is greater than 200 with id and category');

let fetchItem = products.filter((item) => {
    if(item.price > 200){

        return {id :item.id ,category : item.category}
    }
}).map((i) =>{

    return{id : i.id , category : i.category}
})
console.log(fetchItem);



// i want to get the total price of all items

//deep dive into reduce
//syntax
// array.reduce((accumulator, currentValue, index, array) => {
//     // logic here
//   }, initialValue)

// Parameter | What it is
// accumulator | Carries over the result from previous iteration i.e in loop previous value
// currentValue | Current item in the array
// index | Index of the current item (optional)
// array | The original array (optional)
// initialValue | (Optional but recommended) Starting value of the accumulator

console.log('Total price of all items');

                   //item.price return [700, 120, 150, 5, 300] so to take single value use intial value 0
const price = products.map((item)=> item.price).reduce((acc, curr) =>{
    return acc + curr;
},0)

console.log(price);



//most easy way directly use reduce on array of object
console.log('Total price of all items using reduce directly on array of object');

let totalPrice = products.reduce((acc, cvalue) =>{
     console.log(cvalue.price);
    return acc + cvalue.price;
},0)
console.log('toooop',totalPrice);







//   second object 

const products2 = [
    { id: 1, name: "Phone", category: "Electronics" },
    { id: 2, name: "Laptop", category: "Electronics" },
    { id: 3, name: "Shirt", category: "Clothing" },
    { id: 4, name: "Jeans", category: "Clothing" },
    { id: 5, name: "Book", category: "Education" },
  ];

  //count the number of products in each category

  