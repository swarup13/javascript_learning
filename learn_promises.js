

//learn to create promise


let p1 = new Promise((resolve , reject) => {

     //here we write async task we perform
     // e.g   db call , network call ,file handling


     setTimeout(function(){

        console.log("Async Task is Completed");
        
          resolve(); //we have to call
     } , 5000)
})


// to consume promise
//.then - is related to resolve
p1.then(function(){

    console.log("task is resolved");
    
})




//we also write promise directly 

new Promise(function(resolve , reject){

    setTimeout( function(){

        console.log('learn syntax of promise');
        resolve();
        
    }, 2000)
}).then(function(){
    console.log("we can perform promise chaining");
    
})


// if r

const p2 = new Promise(function(resolve , reject){

      setTimeout(function(){

        let err = true;
       
         if(!err){

            resolve({username : 'sham singh' , password: '123'})
         }else{

            reject('Error: with 404 not found')
         }
            
        
      },2000)
})

p2.then(function(user){
    console.log(user);
    
}).catch(function(err){

    console.log('error is occured ');
    
})

