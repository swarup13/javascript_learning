




class Solution {

    //console.log(findTwoElement([4, 3, 6, 2, 1, 1])) // [1, 5];
    
     // Function to find two repeating elements in an array of size n.
     findTwoElement(arr) {
        // code here
        let missing = -1;
        let duplicate = -1
        
        let uniqueSet  = new Set();
        
        const n =  arr.length+1
        let expectedSum  = (n*(n+1))/2  
        let actualSum  =  arr.reduce((sum ,  num) => sum + num ,0)
        
        missing  =  expectedSum -actualSum
        
        for(let i =0 ; i< arr.length ; i++){
            
            if(uniqueSet.has(arr[i])){
                duplicate = arr[i]
            } else{
                uniqueSet.add(arr[i])
            }
        } 
    
        
        
        
        return [duplicate, missing];
      }
    }
    
    let  solution = new Solution();
    console.log(solution.findTwoElement([1, 5, 3, 4, 5]));