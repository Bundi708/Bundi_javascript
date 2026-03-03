// Given arr = [1, 2, 3]write a nested loop to print:
// 11
// 12
// 13
// 21
// 22
// 23
// 31
// 32
// 33



// Write a function to reverse ifLong(word). If word length >4  reverse it otherwise return "too short"

function reverseIfLong(word){
    let reversed=""
        if(word.length >4){
            for(let i = word.length-1; i>0; i--) {
                console.log(reversed)
            }
        }
        
        else{
            console.log("Too short")
        }
}
reverseIfLong("word")