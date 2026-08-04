function greet() {
    console.log("Hello Everyone");
}
greet();

let greet1 = function() {
    console.log("Hello everyone from fun expresion");
}
greet1()

let greet2 = () => console.log("Hello everyone from arrey");
greet2();

(function() {
    console.log("from iife");

})();