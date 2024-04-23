

// we can write object using

// object literals (store in form of key : value pair)



// let data = {

//     name : "swarup",

//     address : "pune" ,

//     age : 26 ,

//     display : function(){

//         console.log(`my name id ${data.name} having age ${data.age} and i'm live in ${data.address} `);
//     },

//     //or we write function

//     designation (){

//         console.log(`woking in xyz company as software developer`);
//     }
// }


// // to access them for variable

//    console.log(data.name);
//    console.log(data.address);
//    console.log(data.age);
     
// // to access method

// data.display();
// data.designation();




// call one object inside another object


let data1 = {

    myName : { 
        
       name : "shreyas",

       surName : "balekundri"

},
    address : "pune" ,

    age : 26 ,

    display : function(){

        console.log(`my name is ${data1.myName.name} having age ${data1.age} and i'm live in ${data1.address} `);
    }

}


// to call function

data1.display();


// to find surName

console.log(data1.myName.surName);
