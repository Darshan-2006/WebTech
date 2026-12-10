let personalDetails = {
    stdName : "Darshan",
    age : 20,
    contact : 7760212055,
    address : "HSR Layout",
    isActive : true,
    status : "Single",
    gender : "Male",
    BD : "05-01-2006",
    blood_group : "B+"
}

//Accessing the value with the help of key
// console.log(personalDetails.stdName)

//update the value using key
personalDetails.status = "Still_Single"
// console.log(personalDetails)

//Add the new pair
personalDetails.instagram="thee._.ghostt";
// console.log(personalDetails)

//Deleting the existing item
delete personalDetails.BD
// console.log(personalDetails)

// Built-in method

//1. values()
// console.log(Object.values(personalDetails))

//2. keys()
// console.log(Object.keys(personalDetails))

//3. entries() - returns array of all keys and values of object
// console.log(Object.entries(personalDetails))

//4. assign()
let address = {
    permanent : "KGF",
    temp : "Bangalore",
    pincode : 560102
}
let res = Object.assign(personalDetails,address)
console.log(res)


//5. seal()
Object.seal(address)
address.state = "Karnataka"
console.log(address)
// delete address.pincode
// console.log(address)

//6. freeze()
Object.freeze(address)
address.pincode = 563115
console.log(address)


//JSON (JavaScript Object Notation)
