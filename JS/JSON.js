let JSON_DATA= `{
    "stdName" : "Darshan",
    "age" : 20,
    "contact" : 7760212055,
    "address" : "HSR Layout",
    "isActive" : true,
    "status" : "Single",
    "gender" : "Male",
    "BD" : "05-01-2006",
    "blood_group" : "B+"
}`

let JSOBJECT = JSON.parse(JSON_DATA)
console.log("JSON DATA", JSON_DATA)
console.log("JS OBJECT", JSOBJECT)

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
};

// 2. stringify() - it converts js object to JSON data 
let JSON_Converted = JSON.stringify(personalDetails)
console.log(personalDetails)
console.log(JSON_Converted)