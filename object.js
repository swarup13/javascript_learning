// objects are the most imp datatype in js - reference type    non primitive

// we can store object in key : value pair

// key can be String (variable name / function name) &
// value can be anything primitive / reference type

// Object()  can be called with or without new keyword. Both create a new object.

 

// ways to create Objects

//1. help of constructor

// with help of constructor we instantiate an object in jS
// constructor is nothing but function
// function pass as constructor along with new keyword where we give values to object
// with help of new keyword it allows to create multiple objects



// new will create object to car
// let car = new vehicle('brezza' , 'Suzuki' , '850 cc');  // value initalize


// function vehicle(name , maker , engine){   // pass argument

//       this.name = name ;

//       this. maker = maker ;

//       this. engine = engine;
// }



//  call
// we access properties with help of obj_name.variable_name

// console.log("car name =" + car.name);
// console.log("car maker =" + car.maker);
// console.log("car engine capacity =" + car.engine);



// 2. help of object literals

// we define property & value inside { }


  let pen = {

        name : "pin point",      //ceperated by comma

        company : "cello" ,

        price : 10
  };


  // to call or access

//with help of . operator
  console.log(pen.name);
  console.log(pen.company);
//2nd way - use [] bracket    
  console.log(pen['price']);  

// we can add properties   data

pen.color = "blue";

//console.log(pen);

console.log("=============================");
//also we add methods while creation of object or added later


let pen1 = {

    name : "pin point",      //ceperated by comma

    company : "cello" ,

    price : 10 ,

    write : function(){

         console.log("we can write function inside object ");

    }
};


//pen1.write();   // call method


// add method 

pen1.change = function(){

     console.log("u can change pen");
}


//pen1.change();



// 3rd. way - using   Object.create(pass previous object) method

// it will refere previous obj.


let work = {

      name : "swarup" ,
      type : "IT" ,

      designation : "software developer" ,

      sal : 29000 ,

       salary : function(){    //inside object we pass function also

           
            console.log("name of employee" + this.name + "having salary =" + this.sal)  ;
       }
};


let dowork = Object.create(work);

  // access
//    console.log(dowork.name);
//    console.log(dowork.type);
//    console.log( dowork.designation);
    
    
   

    dowork.salary();



    //4th. way - Using es6 classes
    //ES6 supports class concept like any other Statically typed or object oriented language. So, object can be created out of a class in javascript as well.

    class food {

          constructor(name , price , type){

               this.name = name;

               this.price = price ;

               this.type = type; 
          }
        }
    
        let eat = new food( 'sandwitch' , 40 , 'veg');

     //    console.log(eat.name);
     //    console.log(eat.type);
     //    console.log(eat.price);




     //inside object we can pass



     var obj = {

           "fLearn" : "html" ,

           "price" : 3500 ,

           "mode" : "online" ,


           obj2 :{

                "sLearn" : "css" ,
                "price" : 2500 ,

                "mode" : "online" , 

                 loc : ['pune' , 'banglore' , 'hydrabad']




           }
     }

     console.log(obj);

     console.log('price of html is',obj.price);

     console.log('to access an array' , obj.obj2.l[1]);