// given a word "javascript" loop to count how many vowels are in the word.
let word= "javascript";
let count= 0
for (let i=0; i<word.length;i++){
   let letter = word[i];
   if(letter ==="a" || letter==="e" || letter==="i" || letter === "o" || letter ==="u"){
    count++
}
}
console.log(count)