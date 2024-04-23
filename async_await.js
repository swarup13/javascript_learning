

// declare async function

// async function hi(){

//      console.log("Hi there");
// }

// hi(); //call



// async function always return promise

async function display(){

   // return promise

   return new Promise((resolve , reject) =>{

           setTimeout(() =>{
           
             console.log("display promise");

             //after display

             resolve(200);
                     
           } , 3000);
   });

}

 
 // normal way call
  
  //display();


  // we not use likke this

  //await.display();   ReferenceError: await is not defined


// way to use await

  async function getDisplay(){

     await display();
     await display();   //2nd call
     //we can give multiple call with time interval
  }


  // so we have to call getDisplay()

 // getDisplay();





 // another way to use async await


 let getData = (id) =>{

         return new Promise((resolve , reject) =>{

             setTimeout(()=>{

                 console.log("id" , id);

                    resolve("success");

             } , 2000);
         });
       
 }



 // use async fun & within call await

 async function fetchData(){


    //with help of await function_Name()
     await getData(1);

     await getData(2);

     console.log("waiting for last id");

     await getData(3);
 }

 // so call fetchData()
 // fetchData();

  // if we dont want to call function fetchData() we have 

  // another way  iief


  // in this dont need to function name all enclosed in (function)

   // after that to call ()    to run;


   (async function (){


    //with help of await function_Name()
     await getData(1);

     await getData(2);

     console.log("waiting for last id");

     await getData(3);
 }) ();