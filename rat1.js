// print the values and etop immediately a negative number is found
function stopAtNegative(arr){
    for (let x = 0; x<arr.length; x++){
        if (arr[x]<0){
             break
        }
         console.log(arr[x])
}   
    }
   
stopAtNegative([4, 7, 2, -5, 9])