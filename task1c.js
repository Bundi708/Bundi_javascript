// find the largest number in the array
let numbers =[10, 20, 4, 45, 99, 1];

let largest = numbers[0];

for (let x = 0; x < numbers.length; x++) {
    if (numbers [x] >largest) {
        largest = numbers[x]
    }
}
console.log(largest)