let username = "admin"
let password = "1234"

if (username === "admin" ){
    if (password === "1234"){
        console.log("Login Successful")
    } else {
        console.log("Incorrect Password")
    }
} else {
    console.log("Incorrect Username")
}



let name = prompt("Enter Your Name")
console.log(name)


//const prompt = require("prompt-sync")({sigint: true});
//let num = +prompt("Enter a number: ");
//console.log("The number is: " + num);
//console.log(typeof num)