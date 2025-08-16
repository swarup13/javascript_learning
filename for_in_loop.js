//for in loop allows you to loop through properties of an object

var color = {
   
     c1 : 'blue',

     c2 : 'red' ,

     c3 : 'green' 
     
};

// syntax -


for(let res in color){

  //   console.log(color[res]);   //it will print value blue,red,green


  //   console.log(res);    //c1,c2,c3
     

     //to print key value pair

console.log(`key is ${res} and value is ${color[res]}`);

     
}


//for array is not recommended bca. it iterate over keys it will print index of array

let a = [1,2,3,4,5];

for(let res in a){
    // console.log(res); //print index

     console.log(a[res]); //to print value
         
}

