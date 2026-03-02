// Global scope

let name = "Duncan";

function greet(){
    console.log(`Good afternoon ${name}`)
}
greet()





// Function scope

function sayHello() {
    let message = "hello";
    console.log(message)
}
sayHello()


// Block scope

{
let x = 10;
console.log(x)
}