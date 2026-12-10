let place = `Bengalore`
console.log(typeof(place))
console.log(place)

//hoisting 
// console.log(a)
var a = 10; //undefined var is hoisted and initialized with undefined
// console.log(b)
let b = 20; //ReferenceError: Cannot access 'b' before initialization
// console.log(c)
const c = 30; //ReferenceError: Cannot access 'c' before initialization

let num = 2123456789987654323456098765n; //bigint
console.log(num)
console.log(typeof(num))

//Boolean
let isAvailable = true;
console.log(isAvailable,typeof(isAvailable))

let isActive = false;
console.log(isActive,typeof(isActive))

// undefined
let d;
console.log(d,typeof(d))

//null(empty|void)
let e = null;
console.log(e,typeof(e)) //null object


// OBJECT => the collection of keys and value pairs (items)
//seperated by commas (,), and enclosed wihin {}  //same value ut not keys
// let obj={
// key1: value1,
//}

