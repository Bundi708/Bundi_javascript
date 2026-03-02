// loop from 1 to 20. Stop the loop immediately when the number is divisible by 7.

// let x = 1;
// for(x> 1; x<21; x++){
//     if(x %7 ==0){
//         console.log(x)
//     }
// }


for (let num = 1; num <=20; num++) {
    if(num % 7 == 0){
        console.log(`loop stops at ${num}`)
        break
    }
}