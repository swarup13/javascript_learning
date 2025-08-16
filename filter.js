

//filter

//use -  it filter out array and returns a new array with only the elements that satisfy the condition.

//1.array
//Use filter() when you want to create a subset of an array.
let a = [1,5,2,3,5];
console.log(a);

let res = a.filter(ele => ele > 3);

console.log('filtered array', res);




//2 array of objects



let oo = [{age:23, name:'dsdd'},
    {age:24,name:'jdks'}
]


let res1 = oo.filter(e => e.age >23)
console.log(res1);
 


const employees = [
    { name: 'A', salary: 20000 },
    { name: 'B', salary: 40000 },
    { name: 'C', salary: 50000 }
  ];


  //find salary over 40000

  let salary = employees.filter((ele) =>{
    return ele.salary > 40000;
  });

  console.log('salary filtered above 40000:', salary);



  //3. filtering string array
   
   const words = ['apple', 'banana', 'avocado', 'berry'];
  

   const firstWord = words.filter((ele) =>{
       return ele.startsWith('a');
   })

   console.log('words starting with a:', firstWord);
   

   const check = words.filter((ele) =>{

      return ele.includes('y');
   })

   console.log('words containing y:', check);
   























