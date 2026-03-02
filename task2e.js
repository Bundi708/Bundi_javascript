// find odd numbers in [3,7,10,13,18,21]

let values = [3, 7, 10, 13, 18, 21]
let count = 0;
for (let x= 0; x <values.length; x++){
    let number = values[x]
    if(number % 2 !=0){
        count++
    }
}
console.log(count);