



//Use reduce() when you need a single value (sum, product, maximum, etc.) derived from the array.

let a = [2,5,96,4,4,312,1];


let res = a.reduce((ans,index) => ans + index);
console.log(res);



//2. Array Of  object
//Q.  Calculate the total salary of employees.

let obj = [{name:'ndnnn', salary:1000},
    {name:'jndmnd', salary:50000},
    {name:'ikejk', salary:6000}
]

let ans = obj.reduce((cv,emp) => cv + emp.salary, 0);

console.log(ans);



//max of salary

let max = obj.reduce((a,b) => {

    if(b.salary > a.salary){

        return b;      
    }else{
            
     return a;
    }
   
})

console.log('Max', max.salary);




//flatten Array

let arr = [ [1,2,3], [46], [7,8]];

let flat = arr.reduce((a,b) => a.concat(b), []);
console.log('Flatten Array will be',flat); // [1,2,3,46,7,8]



