// Given the word "loop" , use loop to reverse it

let word= "loop"
let reversed = ""
for(let letter = word.length-1; letter >= 0; letter --){
    reversed += word[letter]
}
console.log(reversed)
