

//fetch userdata using promise


function fetchData(userId){

     return new Promise((resolve , reject) =>{

        setTimeout(() =>{

            const fakedata = {
   
                1: {name:'ssb' , age: 21},
                2: {name:'charli' , age: 22}
            };
   
            const userdata = fakedata[userId];

            if(userdata){

                 resolve(userdata);
            }else{

                reject('user not found');
            }
   debugger;
        }, 2000);
         
     });
}


fetchData(2)
    .then(userdata => {
        console.log('User Data:', userdata);
    })
    .catch(error => {
        console.error('Error:', error);
    });