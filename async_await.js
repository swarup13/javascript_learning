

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
  
  display();


  // we not use likke this

  //await.display();   ReferenceError: await is not defined


// way to use await

  async function getDisplay(){

     await display();
    await display();   //2nd call
     //we can give multiple call with time interval
  }


  // so we have to call getDisplay()
   getDisplay();





