const posts = [

    {title : 'post one' , body:'from post one'},
    {title : 'post two' , body:'from post two'}
];

function getPosts(){

    setTimeout(() =>{

         let output = '';

        posts.forEach((p) =>{

             output += `<h2>${p.title}</h2>`

        });
 
         document.body.innerHTML = output;

    },2000);
}



// to create post

function createPost(post , callbk ){

    setTimeout(() =>{

         posts.push(post);

         callbk();
    },3000);
}

createPost({title : 'post three' , body:'from post three'} , getPosts)

//call
getPosts();
