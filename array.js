
// whem we want to store multiple data in a single variable then go for array

// in js array concept we can store diffrent type of data (hetrogenious data)

// let cars = ['bmw' , 'mahindra' , 'suzukki'];

// //console.log(cars);

//  // to access with help of index

// //console.log(cars[1]);  // mahindra


// // way to create array

//  let ar = new Array;  // optional  Array is an class in jS

//  ar = [1,'w',3]

// // console.log(ar);


//  // to check length of array

// // console.log(ar.length); // 3

//  // to find how no. index of array

//  //console.log(ar.length -1);  // index = 2




//  // using for loop traverse 

//    let names = ['namo' , 'jj' , 'lala', 'deva' , 'mahesh' ]

//     for(let i = 0 ; i< names.length ; i++){

//        //  console.log(names[i]);
//     }
   

//     //es6 ->  using for in loop & for of loop

// // for in loop used to looping properties of an object
//      for(let ele in names){

//         //  console.log(names[ele]);
//      }



// // for of loop used to looping value of iterable element/object
//      for(let ele1 of names){

//         // console.log(ele1);
//      }



//  console.log("------------------");
//      // foreach loop 
//      // is method in array which calls function for each element in array



//      names.forEach(function(ele){  // we create annonymous function

//      //    console.log(ele);
//      });


//      //  console.log("----------------");
//       //use arrow function in for each

// //forEach(value , index , array) accept 3 param. last 2 optional
//       names.forEach((ele1 , index , array)  =>{

//         //  console.log(ele1 + " : " + index + "  :" + array);
//       })




      // basic methods of array



      // 1. to modify the array (update)


      var v = ["abc" , "pqr" , "xyz" , "ssb"];


      v[3] = "llb";

      //console.log(v);


      // 2.  to add the element

      // 2. methods       i -  push(data)  add at last element

       // ii -   unshift(data) to add at first element


       v.push("kbc");

     //  console.log(v);


       v.unshift("aaa");
     //  console.log(v);



       // 3. to remove data in array element

       // 3 methods     i - pop() remove last ele. and give array

       // ii -   shift()  remove first ele. and give array

       // iii -  slice(startindex , endindex , string)

     

    // v.pop();

    // console.log(v);  // remove last ele. & return array

    // v.shift();

    // console.log(v);

 
       
      // splice method

       
       let s = ["amar" , "tushar" , "mahesh"];


       // to remove ele. using slice

       
       let s1 = s.splice(1,2);
      // console.log(s1);
      



  // 4. increse or decrese array length

     
  v.length = 5;

//  console.log(v);

 //  v.push("kkr");

 //   console.log(v);

 //v.length = 2;

// console.log(v);


// iterating through foreach loop


 v.forEach(function f(value){
 
        //console.log(value);

 });
 


 // 5. check typeof array
 
 console.log(typeof v);  //object



 //create square of given array

  var arr  = [2,3,4,5,6] ;

  var square =[];

  for(var i =0 ; i < arr.length ; i++){

        square.push(arr[i] * arr[i]);
  }

  console.log(square);

