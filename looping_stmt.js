

// 1. while loop

    
 // syntax -   while(cond.){stmts;}


   let i = 0;

   while(i < 10){

        console.log("from while loop");

         i++;    // increment is mandatory else it goes infinite
   }




   // 2. do while loop


     // syntax -       do{stmt} while(cond.);

 
       let j = 1;
     do{

          console.log(j);

           j++;
           
     }while(j<=5);


     // if cond. is false tthen also it execute onces

      let k = 1;

     do{

         console.log("invalid");
         
         k++;
     }while(k > 4);  // even if cond. is false it executes onces



     // for loop

     // syntax     for(initalization ; cond ; update){ stmts;}



     for(let l = 0 ; l < 5 ; l++ ){

           console.log("hi");

     }

       
      // print table of 8

      
        for(let i = 1 ; i<=10 ; i++){

               let tableOf = 7;

           //    console.log(tableOf + "*" + i + "= " + tableOf * i);
             
//insted of concatination we use templete literals (` ${value/variable}` backtik)
           //es6 concept called - templete literal / templete string

           console.log( ` ${tableOf}  * ${i} = ${tableOf * i} `);
        }

      

     // 4. for-in   loop  used to iterate through properties of an object


     const obj = {
          
            name : "sham",

            loc : "pune"
     };


     for(const prop in obj){

         console.log(prop + ':'+ obj[prop]);    // prop is key. which used to access value of obj.
     }

     //eg.2  

     const student = {
         
         rno : 1,

         name : 'ssb',

         mob : 84567890 
     };


     // 5. use for in loop


     for(let x in student){

          console.log(x + ':' + student[x]);
     }


     // for of  use array

      const no = [1, 3, 5, 6];

      for(let y of no){
          
           console.log(y);  // it deals with values of an object
      }


      // 6. for of loop   for string


      let s = "javascript";


      for(let z of s){

          console.log(z);
      }


      




      // 7. foreach loop

// it is arrays method which calls function onces for each array element

      const no1 = [1,2,3];


      no1.forEach(myf);   // ArraName.foreach(functionName);

      function myf(value){

         console.log(value);   // at a time call each array (callback function)
      }