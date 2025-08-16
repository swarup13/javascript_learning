
// substring(start index , end index)


// extract string give new string


let str = "javascript tutorial";

let substr = str.substring(0 , 10);

//console.log(substr);


// toUpperCase() 

let u =str.toUpperCase();

//console.log(u);

//toLowerCase()

let l = str.toLowerCase();

//console.log(l);


// replace()  - the specified text

let r = str.replace('javascript' , 'bootstrap');

//console.log(r);















//  to Access characters from string


let ca  = str.charAt(4);

//console.log(ca);  // s


// to iterate

for(let i =0 ; i < str.length ; i++){

   //  console.log(str.charAt(i));
}




// comparision of string

// using  1. equality op. ==
// 2. localcompare(compare var.)


let str1 = "jj";
let str2 = new String("jj");

// console.log(str1 == str2);    // true
// console.log(str1.localeCompare(str2));  // 0

// localcompare() method ret. difference of ascii value



// passing js String as object

let str3 = new String("lala");
let str4 = new String("lala");

// console.log(str3 == str4);
// console.log(str3 === str4);


// extracting element (character)   1.charAt(index) - return charcter at that index

// 2. charCodeAt(index)

// which will return utf code ascii value of specified index

let s6 = "aABZ";

let cc = s6.charCodeAt(0);

//console.log(cc);  // 97

let cc1 = s6.charCodeAt(1);
//console.log(cc1);  //65


//at(index)

// intro es2022 which will return character with specified index



// extracting part of string 


// 3 methods slice(start index, end index)  -  which extract part of string & return new extracted string

 //substring(start index, end index)     1&3 are similar

 //substr(start , length)


 // if the index given negative it starts from right to left

 let s7 = "hello there i am swarup";

 let sl = s7.slice(0 ,7);
// console.log(sl);  //hello t


 let sub = s7.substring(7);
// console.log(sub);  // if we giive one para from that it take remain. string


 
 // substr(start index , length)

 // return string from start index to length specified

 let s8 = "apple ,banana,carrot";

 let sustr = s8.substr(7, 7);

 //console.log(sustr);




 // concat(varName)

let s9 = "abc";
let s10 = "xyz";

//console.log(s9.concat(s10));



//trim() - use to remove white space in both side


let t=  "   trim space  ";

let tr =t.trim();
//console.log(tr);


//trimStart() is similar to trim() but remove whitespace only starting

//into. es2019
 
let ts = t.trimStart();

//console.log(ts);



//trimEnd() remove whtespce only for left side


let te = t.trimEnd();
//console.log(te);



// padStart() method

// intro. in es2017 to suppoert padding at bigining

let p = "4";

let pad  = p.padStart(4 , "0");  //it takkes length specify -1
//console.log(pad); // 0004



let pad1 = p.padStart(3, "X");
//console.log(pad1);  // XX4

//padEnd(length , specify what to see)

let pe = p.padEnd(3, "#");
//console.log(pe);  //4##




//repeat(count) return no. of copies od string of that count

//it return new string without altering original string


 let re ="don !";

 let rep = re.repeat(3);
// console.log(rep);      // 3 time repeat



 let repl = "hello from myside";

 let repl1 = repl.replace("myside" , "ourside");
 //console.log(repl1);


 // if we do MySide not possible bca. of caseSensitive

 // to replace case sensitive use regular expression  /i flag is(incasesensitive)

 let repl2 = repl1.replace(/OurSide/i , "everyone");
 console.log(repl2);

 //imp note. regular expression not write in double quotes



 // to replace multiple in string

 //   reg. expr      /g flag (global match)

 let reg = "i love india & i love maharashtra";

 // tochange both the love use /g

 let reg1 = reg.replace(/love/g , "like");
 console.log(reg1);


 // to replaceAll("v1" , "new v1")

 let ra = "i like cats and Cats are good";

 //use re. expr.  /g

  ra = ra.replaceAll(/cats/g , "food");
//   ra = ra.replaceAll(/Cats/g , "girls");

  console.log(ra);






 // imp. convert String to Array  

 // using   split() method

 // 3ways use split(",")   split(" ") split("|")

 // if ceperator is not used

 let se = "a,b,c,d";

 console.log(se.split(","));
 console.log(se.split(" "));
 console.log(se.split("|"));

 // if ceperator is not used

 console.log(se.split(""));







