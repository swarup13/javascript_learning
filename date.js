


// date() is object

// ways to create date object

// 1.  new Date();   is constructor

let curdate = new Date();
// console.log(curdate);

// console.log(new Date().toLocaleString());
// console.log(new Date().toString());


// Date.now() 
// will give numeric value in millesecond of current timezone from 1 jan 1970


//console.log( Date.now());


// 2.  new Date(year , month , date , hour , min , sec , millsec );


let d = new Date(2024 , 0 , 31 , 7 , 0 , 2 ,56);

// console.log(d.toLocaleString());   // 31/1/2024, 7:00:02 am

// console.log(d.toString());  //Wed Jan 31 2024 07:00:02 GMT+0530 (India Standard Time)




// 3. new Date(Date String)
//which will create new date object from date object


let d1 = new Date(" 2024 february 1 , 12:00:12");

//console.log(d1.toLocaleString());

// or we can specify

let d2 = new Date("2024-2-1 , 11:23:34");  //iso (international standard) date format follwed Js

//console.log(d2.toString());



// 4  new Date(millsec)

  
// from Date.now   millsec
let d3 = new Date(1706709864877);
//console.log(d3.toLocaleString());  //31/1/2024, 7:34:24 pm

// if we pass 0 then we get  

let d4 = new Date(0);
//console.log(d4.toLocaleString()); //1/1/1970, 5:30:00 am




// Date methods


  let d5 = new Date();   // create date object

  // console.log(d5.toLocaleString());   //31/1/2024, 7:51:10 pm

//   console.log(d5.getFullYear());  //2024

//   console.log(d5.getMonth());   // 0  i.e january

//   console.log(d5.getDate());   // 31

//   console.log(d5.getDay());    // 3 tuesday



  // set methods of Date
  // we get value along with time zone

  d5.setFullYear(2023);
  //console.log(d5);      //2023-01-31T16:42:33.222Z

 // console.log(d5.setMonth(3));   1682951538112 val. in millisecond

 d5.setMonth(2);
// console.log(d5.toString());    //Fri Mar 31 2023 20:05:33 GMT+0530 (India Standard Time)

 d5.setDate(11);
 //console.log(d5);   //2023-03-11T14:35:33.594Z

  // no method for setDay()



  // Time methods

  // console.log(d5.getTime());   //1678553169831  in millisecond
  // console.log(d5.getHours());  // 22  i.e 10pm
  // //i.e after 12 it gives 13...23

  // console.log(d5.getMinutes());  //19

  // console.log(d5.getSeconds());  //50 seconds

  // console.log(d5.getMilliseconds());   // 89 milliseconds


   // set time 

   //console.log(d5.setTime(15));  // 15  i.e 3pm

  //  console.log(d5.setHours(12));   //1678517928840

  //  d5.setHours(5);  //1678517953432
  //  console.log(d5.toLocaleString()); // 11/3/2023, 5:30:04 am  correct one

  //  d5.setMinutes(34);
  //  console.log(d5.toLocaleString());  // 11/3/2023, 5:34:17 am

  //  d5.setMilliseconds(76);
  //  console.log(d5.toLocaleString());

  //  console.log(d5.setMilliseconds());  //NaN


  //when want only time

  console.log(new Date().toLocaleTimeString());


  // when want only date

  console.log(new Date().toLocaleDateString());


  // both

  console.log(new Date().toLocaleString());