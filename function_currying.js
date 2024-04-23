

function sum(n1){

   // console.log(n1);   // 2
    return function(n2){       //annonymous fun. - fun without name

          //  console.log(n1,n2);    // 2 3

               return function(n3){

                 //  console.log(n1 , n2 , n3);    // 2 3 4

                 // to find sum

                 console.log(n1 + n2 + n3);
               }

          }


    }




    sum(2)(3)(4);


//using fat arrow function

//note -  for fat arrow fun. when use return keyword & one line code no need to write return keyword & curly bracis

 let add = (a) =>(b) => (c) => console.log(a + b + c);
     
 // => a return  b return c    
 

add(2)(3)(4);