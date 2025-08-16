

//use event listeners

// here weget class
const check =document.getElementById('test');

console.log(check);

//write fun. which give alert msg
function alertmsg(){

    alert('i love JAVASCRIPT');
}


//use of addEventListner
check.addEventListener('click' , alertmsg);