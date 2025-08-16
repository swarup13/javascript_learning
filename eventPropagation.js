



// 1. event capturing  2. event target  3. event bubbling


// 1. event capturing

// event starts from top of the dom to the target element

//it is not default behaviour in js so to enable

document.getElementsByClassName('capture')[0].addEventListener('click', ()=>{
    alert('capturing event');
},true);

document.getElementsByClassName('capture1')[0].addEventListener('click',()=>{
    alert('capturing child event1');
},true);

//output - capturing event
//         capturing child event1
//so here capturing event will be triggered first then capturing child event1


// 3. event bubbling
document.getElementById('parent').addEventListener('click', function(){

    console.log('parent div');
});


document.getElementById('test').addEventListener('click', ()=>{

    console.log('testchild div');
    
}) 

//output -   testchild div
//           parent div 
//  By default, JavaScript bubbles up events, so the button’s click event triggers first, then the parent div’s event.