


 //for of loop is used to iterate over an array or string , map ,set
 //  and it returns the value of the element


 // for array
 let arr = [1,3,5,2,10];


 for(let e of arr){

    console.log(e);
    
 }


 //for string

 let str = 'hello welcome to javascript';

 for(let e1 of str){
   // console.log(e1);
    
 }

 //for map

 let map = new Map( [['Alice', 'Admin']]);

 map.set('name', 'omi');
 map.set('age', 26);


 for(let e2 of map){

    console.log(e2);
    
 }

   for(let [k,v] of Object.entries(map)){

     console.log(`key is ${k} and value is ${v}`);
     
   }


console.log('object are below');

   //for of loop for objects not iterable

   let obj = {name:'dfghjk',age:56};

   for(let [e4,e5] of Object.entries(obj)){
   //TypeError: obj is not iterable   let e4 of obj
   // console.log(e4);  //if we try to access obj directly it will throw an error 

    //to make object iterable we need to use Object.entries() method


     console.log(`key is ${e4} and value is ${e5}`);
     
    
   }


   //for only access key

   for(let o of Object.keys(obj)){

        console.log(`key is ${o}`);
        
   }

   //for only access value

   for(let o1 of Object.values(obj)){

    console.log(`value is ${o1}`);
    
   }


