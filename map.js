

//map() will return new array of same length

//it traverse over every ele. in array

//The function provided can perform any operation (e.g., mathematical, string manipulation).



//syntax - 
//      let result = array.map((element, index, array) => {
// return value for new array
// });


let obj = [{ name: 'abcd', designation: 'testing' },
{ name: 'xyz', designation: 'developer' }
]


let res = obj.map(e => `${e.name} and ${e.designation}`);

console.log(res);



//string Manipulation

let a = ['akshay', 'bharat', 'china', 'denmark'];

let arr = a.map((e) => e.toUpperCase());
console.log(arr);


//first letter of each word in array capitalize

let capital = a.map((e) => {return e.charAt(0).toUpperCase() + e.slice(1)});

console.log(capital); // ['A', 'B', 'C', 'D']




//add new  property
let obj1 = [{ name: 'abcd', designation: 'testing' },
{ name: 'xyz', designation: 'developer' }
]

let res1 = obj1.map((ele) =>{

    
    if(ele.designation == 'developer'){
        return {...ele, salary: 50000}
    }else{
        return {...ele, salary: 30000};
    }
})


console.log('Add new property:', res1);
// Add new property: [
//     { name: 'abcd', designation: 'testing', salary: 30000 },
//     { name: 'xyz', designation: 'developer', salary: 50000 }
//   ]



// object into array

let obb = {
    name: 'abcd',
    designation: 'testing',
    salary: 30000
}


//return array of key and value  [['key', 'value']]

let ans = Object.entries(obb).map(([key, value]) => {
    return `${key} : ${value}`;
})


console.log('Object into array:', ans);


//Objet.keys() - return array of keys  ['key1', 'key2', 'key3']
let ans1 = Object.keys(obb).map((key) => {
    return `${key}`;
})
console.log(ans1);  //[ 'name', 'designation', 'salary' ]

//Object.values() - return array of values  ['value1', 'value2', 'value3']
let ans2 = Object.values(obb).map((value) => {
    return `${value}`;
})

console.log(ans2);  //[ 'abcd', 'testing', 30000 ]


