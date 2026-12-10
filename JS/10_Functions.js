// parameters -> variables is defined during the function Definition/creation
// Arguments -> values passed to the variables that has been defined as parameter during function call


//Named Function (Function Decleration)
// function sum(a,b = 10){  //=10 id Default
//     console.log(a+b)
// }
// sum(10) //NaN
// sum(10,20)
// sum(8765,45678)
// sum("hello","Welcome")
// sum(10)

// Function with Default Parameter
// function sub(a,b = 10){  //=10 id Default
//     console.log(a-b)
// }
// // sum(10) //NaN
// sub(100,20)



// Function with return statement
// function Divide(a, b=5){
//     console.log("Hello")
//     console.log("Hello")
//     return a/b;
//     console.log("Hello")
//     console.log("Hello")
// }
// let res = Divide(20)
// console.log(res)


// Anonymous Function -> Function Expression 
// Function is defined without passing any function name to it
// you can call the function by storing the specific in a variable and that variable will be used to call the function 

// let Display = function(a,b){
//     // console.log("Hellp, this is anonymous function")
//     console.log(a + b)
// }
// Display(10,20,40,15)


//Rest Parameter (..a) => Grop of Array Elements 
// let Show = function(...a){
//     // console.log("Hello, this is anonymous function")
//     console.log(a)
// }
// Show(10,20,40,15)


// Arrow Function 

// let show = ()=>{
//     console.log("Welcome to Arrow Function")
// }
// show()

// IIFE(immediately invoked function expression)
// console.log("Hello");
// ((a,b)=>{
//     console.log(a+b)
// })(10,20)



//higher ordered function and call-back function
function Display1(){
    console.log("Monday")
}
function Display2(){
    console.log("Tuesday")
}
function Display3(){
    console.log("Wednesday")
}

Display1(Display2(Display3())) //for Display3 Display2 is callback function and for Display1 Display2,3 is Higher-ordered function
