

const url = "https://cat-fact.herokuapp.com/facts";


  
const p1 = document.getElementById("find");

// to send request
//  let promise = fetch(url); //send req. to browser

//  console.log(promise);  //response store inside promise


 // to achive result from promise 

 // use async await

 const getFacts = async () =>{

     console.log("getting data.. ");
     let response =  await fetch(url);

     console.log(response);   // we get response in JSON format

     //to convert json object into js object we have method - json()
       let data = await response.json();

      console.log(data[0].text); //print specific data on console browser
       
 //   p1.innerHTML = data[1].text;

 }



 //getFacts();


