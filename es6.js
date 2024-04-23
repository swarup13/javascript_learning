

//1. let & const
//2.  templete strig


//insted of writing more concatination oper. use templete string/litrals


//   for(let i = 1 ; i <= 10 ; i++ ){

//       // console.log("2" + "*" + i + " =" + 2*i);

//       // use templete Strings

//       console.log(` ${2} * ${i} = ${2 * i}`);  // `` bactik sign
//   }



//   // 3. Arrow function or fat arrow function

// // fat arrow => symbol

// // we always first define function then call else get reference type error.
//   const sub = ( b ,c) => b - c; // if return in only stmt. then no need to write return & {}braces
  

//  console.log( sub(3, 1));



//  // 4. default argument

   
//    // when we pass less actual parameter than fun. parameter then we initialize value directly in fun. parameter
//    // is basically default prameter


//     let add = function(a , b ,c=3){

//          return a + b + c;
//     }


//     console.log(add(1,2));  //NaN
    // so to overcome NaN output we initialize value of c directly





    // array destructuring

    let info = ['omi' , 25 , 'teacher'];


    // traditional way to access


    // console.log(info[0]);

    // or we want store in variable

    // name1 = info[0];
    // age = info[1];
    // designation = info[2];

    // console.log(name1);
    // console.log(age);
    // console.log(designation);



    // so -  array destructuring 

//here we directly pass var.Name to arr.element & access it

    [name2 , age2 , designation2] = info;

    // console.log(name2);
    // console.log(age2);
    // console.log(designation2);



    // object destructuring


    // is same as array destrcturing
    //only difference is here use {}


    let obj = {

        wafers : "balaji",

        price : 10 ,

        type : 'salted',

        weight : '35g'
    }


    // to access object 

//     console.log(obj.wafers);


// // reduce line of code 
//    let {wafers , price , type , weight} = obj;

//    console.log(wafers);
//    console.log(weight);






// spread operator

// used to reduce to write same data again




// const color = ['red' , 'blue' , 'white'];

// const myColor = ['red','blue' , 'white', 'black' , 'green' ];

// // so to write again same data use spread operator

// const myc = [...color, 'black' ,'green'];

// console.log(myc);





// es8 features  2017
// these are the 2 string method present in String

// let s = "workholiic";

// let ans = s.padStart(20);
// console.log(ans);         // tae 19 space before w


// let ans1 = s.padEnd(10);
// console.log(ans1);




// 2. Object.values(objName)

 const person = {name : "xavi" , role : "manager"};


// covert object into array

//  console.log(Object.values(person));


//  // ceperate each array inside one single array

// let obj1 = Object.entries(person);
//   console.log(obj1);


// // to return into object as it is  present in- es9 /   2018


//  console.log(Object.fromEntries(obj1));


 //es9 es2018 features

 // flat()method used to reduce 2 dimens , 3 dimen array into single array


 // use flat(infinity) to acive more than 2d


 const c = [
  ['z1', 'z2'],
  ['z3', 'z4'],
  ['z5', 'z6' , ['z7', 'z8']],
  
 ];


//  console.log(c.flat());

//  console.log(c.flat(Infinity));




// es10


// 1.  bigint

  
  // used to perform mathematical operation above MAX_SAFE_INTEGER



//   let no = Number.MAX_SAFE_INTEGER;

//   console.log(no);  // 9007199254740991      //16 digit


//   //if we want to perform operation 

//   console.log(no + 15);   //9007199254741006  write ans

//   //but

//   console.log(9007199254740991n + 15n);
  

// when wewant perform ope. above MAX_SAFE_INTEGER then use bigint i.e n
   
  let ans = 9007199254740992 + 1;

  console.log(ans);   //9007199254740992

  let ans1 = 9007199254740992n + 1n;
  console.log(ans1);         //9007199254740993n

  console.log(typeof(ans1));  //bigint