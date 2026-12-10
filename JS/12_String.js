let insti = "pyspiders";
let place = "BENGALORE"

// touppercase()
console.log(insti.toUpperCase())
// tolowercase()
console.log(place.toLowerCase())
// length
console.log(insti.length)

// Slice()
console.log(insti.slice(3,5))

// replace()
console.log(insti.replace("pyspiders","spiders"))

//6. concat
let res = insti.concat(place)
console.log("Concatenated string: ", res)

//7. trim()
let address = "        BTM       "
console.log(address.trim())

// 8. trimstart() -  to remove the whitespaces from the starting position
console.log(address.trimStart())

//9. trimEnd() - to remove whitespaces from the ending position
console.log(address.trimEnd())

//10. split()
let sen = "Hello-i'm-Darshan-from-pyspiders"
console.log(sen.split("-",4))

//11. padaStart()
// let insti = "spiders";
console.log(insti.padStart(11,"py"))
console.log(insti.padEnd(15,"PY"))

//indexOf
console.log(insti.indexOf())
//charAt
console.log(insti.charAt())
//charCodeAt
console.log(insti.charCodeAt())