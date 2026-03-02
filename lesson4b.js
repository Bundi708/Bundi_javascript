let greet = function(){
    console.log("Welcome to the world of imposibilities")
}
console.log(typeof(greet))

greet();


// self executing function

(function(){
    console.log("This is invoked without calling it")
})();