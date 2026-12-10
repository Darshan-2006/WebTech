const prompt = require('prompt-sync')({sigint:true});

// const name = prompt('What is your name? ');
// console.log(`Hello, ${name}!`);

let num = prompt('Enter the num: ')

for(let i = 1; i<=10; i++){
    console.log(num, "x", i, "=",num*i)
}