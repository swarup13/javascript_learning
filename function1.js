

// default argument



function check (a ,b = 3){            // here we assign

     console.log(typeof(b));   // undefined

     // we assign value 
 
      // b = 2;

    return a + b;
}

console.log(check(2));;  // if value not assign then - NaN



// rest parameter  (...)

// it alows function to take n no. of argument as an array


function sum (... args){

     let sum =0 ;

     for (let a of args)      // to iterate array take for of loop      
       
      

            sum = sum + a;

            return sum;       
     

}

let z = sum(9,1,2,4,5,6);

console.log(z);



// Arguments as an  object

//  arguments objects is built in js function . 
// it contain array of objects   -  arguments[i]


function max_number(a, b, c ,d ,e){

     let max =0 ;

     for (let index = 0; index < arguments.length; index++) {
        
          if(arguments[index] > max){

              max =  arguments[index] ;
          }

     }

     return max;

}

let m = max_number(8,90,36,234,10)

console.log(m);



// js Function call()


let person = {

      full_name : function(){

         return this.name + " " + this.surname
            
      }
      
}


let person1 = {

      
        name : "swarup" ,

        surname : "balekundri"

}


 let res =person.full_name.call(person1);

 console.log(res);


 // call ("india" , "pune") method takes arguments also



 let person2 = {

  
    full_name : function(city , address){

        return this.name1 + " " + this.surname1 + " " + city +" " + address;
           
     }
     
 }


let person3 = {

     name1 : "shreyas",

    surname1 : "balekundri"

}

 
let res1 =person2.full_name.call(person3 , "india" , "banglore");

 console.log(res1);



 // apply() method is similar to call() method only difference is it take argument in form of array ["india" , "pune"]


 let student = {

       
       student_info : function() {

              return this.name3 +  " " + ","  + this.contact ;
       }
 }


 let s1 = {

       name3 : "anand" ,

       contact : 8585858585 
 }


 console.log( student.student_info.apply(s1));



 let student1 = {

       
     student_info : function(school_name , address) {

            return this.name +  " " + ","  + this.contact  + "," + school_name + "," + "address" ;
     }
}

let s2 = {

      
      name : "kamal" ,

      contact : 9876545678
}


console.log(student1.student_info.apply(s2 , ["sm lohiya" , "kop"]));



// JavaScript arrays do not have a max() method, you can apply the Math.max() method instead



   // to find max in array

    

    console.log(Math.max.apply( "sa", [5, 9 , 1]));  // 9

    console.log(Math.max.apply( " ", [5, 11 , 1]));   //11
    console.log(Math.max.apply( Math, [5, 9 , 1]));  //9
    console.log(Math.max.apply( 0, [5, 9 , 1]));     //9
    console.log(Math.max.apply( 15, [5, 2 , 1]));       // 5 it only checkks in array that we pass

    //  if the first argument of the apply() method is not an object, it becomes the owner(object) of the invoked function. In "non-strict" mode, it becomes the global object




    // Function borrowing 

    // we  have - bind(object)  accpept object as argument
    
    // it will borrow -> method from one object to another object


    let user = {

     email : "abc@gmail" ,

     pass : "6263" ,
           
                do1 : function(){

                      
                     console.log("it will do Login");

                     return this.email + " ," + this.pass ;
                }
    }


    let server = {

     email : "pok@gmail" ,

     pass : "001" ,

     show : function(){

           console.log("from server");
     }

          
    }

    let do1 = user.do1.bind(server)
// server obj. borrows do1 method from user object
    console.log(do1());



const person4 = {
     firstName:"John",
     lastName: "Doe",
     fullName: function () {
       return this.firstName + " " + this.lastName;
     }
   }
   
   const member = {
     firstName:"Hege",
     lastName: "Nilsen",
   }
   
   let fullName = person4.fullName.bind(member);
      
   console.log(fullName());


   // use of bind()


   let pet_name = {

        n1 : "daku" ,
        
         display : function(){

           return this.n1 ;
         }
   }

  // console.log(pet_name.display());;

  

 //  setTimeout(pet_name.display, 4000);

 let display = pet_name.display.bind(pet_name);

setTimeout(display , 4000);
