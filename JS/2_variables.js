// var - it is global scope variable 
// var a = 20
// console.log('accesing the variable outside the block', a)
// {
//     var a = 10
//     console.log('accesing the variable outside the block', a)
// }

//re-declaration
// {
//     var a = 10
//     // console.log(a) # undefined
//     console.log("before re-dec", a)
//     var a = 20
//     console.log("after re-dec", a)

// }

// re-initialization 

// var b = "BTM"
// console.log("before re-init ", b)

// b = "Bangalore"
// console.log("after re-init", b)

//let
// {
//     let institute = "pyspiders"
//     console.log("inside the block ", institute)
//     institute = 'BTM'
//     let institute = "BTM"
//     console.log("after re-doc",institute)
//     console.log("after re-init",institute)

// }
// console.log("outside the block ", institute) //error

// // const - block scoped, no re-declaration, no re-initialization (re-assignment)
// {
//     const company = "Pyspiders"
//     console.log("inside block - initial const", company);
    
//     // Re-assignment attempt (will throw TypeError)
//     // company = "BTM";  // Uncomment to see error: Assignment to constant variable.
//     console.log("re-assignment commented to avoid error");
// }

// console.log("outside block", company);  // ReferenceError if trying to access outside block

// // Re-declaration attempt (SyntaxError)
// // const company = "new value";  // Uncomment in same scope to see: Identifier 'company' has already been declared.

// // const with object (properties mutable, but not re-assignable)
// const student = {name: "Darshan", place: "BTM"};
// console.log("const object initial", student.name);
// // student.name = "Ramesh";  // Allowed: console.log(student.name); // "Ramesh"
// console.log("object property mutation allowed (commented)");
// // student = {name: "New"};  // TypeError: Assignment to constant variable.



//temporary dead zone = the time bw the declaration and initialization

//var
console.log(a)
console.log(b)
console.log(c)


var a = "Banglore"
const b = "BTM"
let c = "Mysore"
