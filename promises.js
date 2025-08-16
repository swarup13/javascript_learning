

// way to create promise
// resolve, reject are the fun. handler


 let promise = new Promise((resolve , reject) =>{

     console.log("new promise created");

//     // to fulfil promise
// //check on browser console
 resolve(1);  // functionautomatically created by js

//    // to rejected   promise

    reject("error in promise");
 })




// when we got promise
// we have 2 methods   .then((res) =>{ ..fun})     .catch((err) =>{...fun})


let getPromise = () =>{

     
     return new Promise((resolve , reject) =>{

         console.log("getting data from promise");

         //resolve("promise return with success");

         reject("network error");
     })
}


// this getPromise() function is resolve then

// let promise = getPromise();


// promise.then((res)=>{

//      console.log("After success it is now fulfilled" , res);
     

//      //res will print resolve()method stmt
// });



// //if promise is not handled

// promise.catch((err) =>{

//       console.log("it is an error");
// })





// promise chaining 


// inside .then write another promise


// function async1(){

//      return new Promise((resolve , reject) =>{


//         setTimeout(() =>{

//             console.log("data1 print");   
            
//             resolve("success");
            
//         } , 4000);


//      } );
    
// };

  


// function async2(){

//     return new Promise((resolve , reject) =>{


//        setTimeout(() =>{

//            console.log("data2 print");   
           
//            resolve(" with success");
           
//        } , 4000);


//     } );
   
// };


//  console.log("fetching data1");

// let promise1 = async1();
// promise1.then((res)=>{

//      console.log(res);
//           console.log("fetching data2");
//      let promise2 = async2();

//      promise2.then((res1) =>{

//         console.log(res1);
//      })
// })



// when we print outside it print at atime if we want one by one
// inside 1st promise write next promise

// let promise2 = async2();
// promise2.then((res)=>{

//      console.log(res);
// })





// Another way of chaining

// function getData(id){

//     return new Promise((resolve , reject) =>{

  
//          setTimeout(()=>{
  
//              console.log("data" , id);

//              resolve("success with ok");
             
//          } , 2000);
         
//     })
// }


// getData(1).then((res) =>{    // if this success

//     return getData(2);  // then return next data
//                                    // then call second
// }).then((res) =>{

//      return getData(3);

// }).then((res) =>{

//       console.log("final result :  ", res);
// })


//output 
// data 1
// data 2
// data 3
// finally done  success with ok