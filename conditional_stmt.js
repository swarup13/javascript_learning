


// check year is leap year or not


  let year = 2022;

   if(year % 4 === 0  || year % 400 === 0 ){

         console.log("given year is a leap year");
   }
   else if(year % 100 === 0){

        console.log("year is a not leap year");
   }
   else{

       console.log("not a leap year");
   }


   // we have another approch -  1. using ternary operator


   // syntax ->      var.name = (condition) ? value1/expr1 : value2/expr2
   
   // if cond. true value1 execute  if cond. false value2 execute


   
     let year1 = 2100;

     if(year1 % 100 === 0 ? year1 %400 === 0 : year1 % 4 === 0){

         console.log("given year :"+ year1 + "is a leap year");
     }
       else{

            console.log("not a leap year");
       }




       // swith stmt


       let area = "circle";

       let pi = 3.14 , r = 5 , l = 4 , b =3;

       switch (area) {                 // in switch cond. we pass vari. , value , exprees.


        case 'circle': {               // in case block we pass value / expression & not var.Name

               console.log("Area of circle :" + " "+ pi *r *r);

               break;
        }

        case 'triangle' : {

              console.log("Area of triangle :" + " "+ (0.5 * (l *b)));

              break;
        }


        case 'rectangle' : {

             console.log("Area of rectangle :" + "" + (l * b));

             break;
        }
          
          // break;
       
        default: {

           console.log("invalid data");
          break;
        }
          
       }