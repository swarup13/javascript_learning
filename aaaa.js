 let arrayInput = prompt("enter array");

//let arrayInput = "5 4 3 2 1"; // Example input, replace with your own
let arr = arrayInput.split(" ").map(Number);

console.log('length', arr.length);

for(let i =0 ; i < arr.length ; i++){
    
    for(let j = 0 ; j < arr.length -i -1 ; j++){
        
        if(arr[j] > arr[j+1]){
            
            let temp = arr[j];
            arr[j]= arr[j + 1];
            arr[j + 1] = temp;
        }
        
    }
}
console.log(arr);