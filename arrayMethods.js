


// for search an element

// 1. indexOf(value , index) index is optional

// where we want to start the index is specify in index


let city = ['pune' , "kolhapur" ,"karad" , "satara" , 'karad' , 'pune'];



  // console.log(city.indexOf("kolhapur")); //1

  // console.log(city.indexOf("pune"));     // 0

  // console.log(city.indexOf("pune",2));   // 4

  // console.log(city.indexOf("kolh"));       // -1



  // 2. lastIndexOf(value , index)

//   
// it return the last index present in the element

//   console.log(city.lastIndexOf('pune'));   // 5

//  console.log(city.lastIndexOf('karad' , 4));  //4


 //console.log(city.lastIndexOf('karad' , 3));  //2

 //3. includes(element)  which gives boolean value

 // if present - true   else false


// console.log(city.includes("pune")); // true



// to fetch the data

// 4. find(function) which accept funName

//return value of first array element that passes a test function

// it checks from left to write

const no = [ 34, 23, 45 , 14 , 56 , 70];


    //  console.log(no.find(myfn));;



     function myfn(value){

           if(value > 35){

              return value;      // 45
           }
     }



     // findIndex  - which gives index ofthat first element that pass in test function

// if value not found in array then give -1
      const n = [56 , 89 , 23 , 70 , 80 , 45];


      // console.log(n.findIndex(ans));  //index ->  3 


       function ans( value ){

            if(value == 70){

                return ans;
            }
      }

      

  // findLast() method checks from last to first (backword)

  // introduced in es2023


  const temp = [ 34 , 45 , 43 , 32 , 41 , 42 , 30 , 25];


  let high = temp.findLast( x => x > 40);  // 42

  // console.log(high);


  // findLastIndex

  let high1 = temp.findLastIndex( x => x > 40);  // index - 5

  // console.log(high1);






  // 3.  sorting


  // to sort an array alphabatically use sort()

   // i.e   ascending order

  const a = ["kamal" , "fatu" , "opa" , "xavi" , "messi"];

   
   //console.log(a.sort()); // [f,k ,m ,o ,x]



   // to reverse an array


  // console.log(a.reverse());


   // using combination of sort and reverse we can sort array in decending order


    // console.log(a.sort());
    // console.log(a.reverse());




    // toSorted() method intro. in es2023
    // which is similar to sort() method but only diff. is toSorted() create an new array without altering main array

// so that store inside a variable


  let sort = a.toSorted();

  //  console.log(a);   // main  
  // console.log(sort);  // new



  // toReversed() same that of reverse() it only create new array


  let rev = a.toReversed();

  // console.log(a);
  // console.log(rev);





  // for numeric value  use sort() method but. bydefault it sort -> String

  // so use compare function

// to ascending order
  const p = [ 23 , 4, 56 , 34 , 100 ,112 , 2 , 233];

            
        

//    console.log( p.sort(function(a ,b) {return a - b}));


    // to decending order


  //  console.log(p.sort(function(a,b) {return b -a}));




    // to sort array in random order

    // we use sort along with compare function


        //console.log(p.sort(function() {return 0.5 - Math.random()}));

        // ever time we get diff. output bca. of Math.random()




        // to find max & min value array no in-built method


        // console.log(p.sort(function(a , b) {return a -b}));

        // console.log("min value : " + " "+ p[0]);

        // console.log("max value : " + " "+ p[p.length -1]);


        // or {return b - a}  max value p[0] min = p[p.length -1]


        // using iteration


        // min value

        // console.log("min value : " +min_value(p));


        function min_value(p){
           
            let length = p.length;

            let min = Infinity ;

            while(length --){

                 if(p[length] < min){

                    min = p[length];
                 }
            }

            return min;
        }


        // to find max value in array -> iterating

  // console.log("max value : "+ max_v(p));

        function max_v(p){

            let length = p.length;

            let max =  - Infinity;


            while( length--){

                 if(p[length] > max){

                    
                         max = p[length];
                 }
            }

            return max;
        }


        
        
        // use Math.min()  and Math.max()   is static method

        // along with spread operator

// it allows to take more than one arguments to iterate
        // console.log(Math.min(...p));






        // 3. Iteration methods


        // 1. foreach(functionName)


        // fun. take 3 parameter value , index , arrayName

        // it calls function for each array element (like callback function)




   let fe = [1 , 3 , 4 , 6]; 
   
   
    // use foreach(fName)

    //call(fe.forEach(myf));

    fe.forEach(myf);

   function myf(fe , index , array ){
     
      // console.log(fe  +" "+ index + " " + array);

      // console.log(fe);
   }



   // 2. map(function)

   // will create an new array without altering original array

   // without value param. does not execute

   // it traverse all the element

const it = [ 10 , 3 , 45 , 55 , 20 , 60];

//console.log(it); // original array


let mp1 = it.map(mp);

//console.log(mp1);  // create new array




 // if we use cond. then traverse all array give boolean value
// return it > 50; // console.log(mp1);
function mp (it){
   return it + 10;
  
  }


// 3. filter(function) 

// creates an new array with specified condition


  let age = [ 25 , 30 , 20 , 34 , 45 ,13 , 50];



  function fil(age ){

       return age > 40;
  }

let newA = age.filter(fil);
 // console.log(newA);            // [45 , 50]





  // reduce(function)

  //  it reduce the value & give single output

  // traverse left to right for every elements of array

  // give  single value output

  // function will accept initial value para before value para  . index , array not used


  
  let a1 = [ 1, 2, 3, 4,5];

  function sum(v1 ,a1){
      
       return v1 + a1;
  }

  // let ans1 = a1.reduce(sum);
  // console.log(ans1);


  // we can assign initialize value directly in function call

  // let ans1 = a1.reduce(sum , 100);
  // console.log(ans1);


  //5. reduceRight is similar to reduce 

  // it traverse from right to left



  // 6. every(function) 

  // it check for every element if cond. satisfy give true else false


function ever(a1){

   return a1 >= 5;
}

let ans2 = a1.every(ever);

console.log(ans2); // true  if cond. fails false



//7 . some(function)

// it checks for all element in array if any of the cond. satisfy returns true else false


let ans3 = a1.some(ever);

console.log(ans3); // true      if cond. fails false



// 8. Array.from(String) returns array object

console.log(Array.from("kjhgfdfg"));

console.log(Array.from(35678)); // empty array


// intro in es6

// 9. keys()  return the keys (index) of the array

let a2 = ["local" , "english" , "retra"];
 let a3 = a2.keys();



   for(let ans4 of a3){

      console.log(ans4);
   }



   // entries()  gives value in key value pair

   let a4 = a2.entries();

   for(let ans4 of a4){

    console.log(ans4);
 }




 // with(index , data)

 // used to update any data without altrering original array

 


 let month = [ " jan" , " feb" , "mar" , "april"];

 let updatemonth = month.with(3 , "apr");

 console.log(updatemonth);