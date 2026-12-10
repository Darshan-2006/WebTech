let movies = ["Ramayan","Dhurandar","spider-man","KGF","Avengers"]
console.log(movies)

// accessing the elements with the help of index number
// console.log(movies[1])

// updating the existing element with the new element
movies[1] = "Salaar"
// console.log(movies)

// add new element
// movies[2] = "War"
// console.log(movies)

// length of array
// console.log(movies.length)

//deleting the existing element
// delete movies[4]
// console.log(movies[4])

// 1. toString()
// console.log(movies)
// console.log(movies.toString())
// let final = movies.toString()
// console.log(final)
// console.log(typeof final, typeof movies)


//2. push()
// movies.push("Toxic")
// console.log(movies)
//3. pop()
// movies.pop()
// console.log(movies)
//4. shift() - remove the element from the first position of existing array
// movies.shift()
// console.log(movies)
//5. unshift() - add the element to the first position of existing array
movies.unshift("toxic")
console.log(movies)
//6. delete()


//7. slice() -
// console.log(movies.slice(1,4))
// console.log(movies.slice())
// console.log(movies.slice(1))
// console.log(movies.slice(0,3))
// console.log(movies.slice(-3,-1))

//9. map() - iterates through the array and fetch the elements and return the new array
// let res = movies.map((ele)=>{
//     console.log(ele)
// })
// console.log(typeof res)

//10. foreach() - iterate over each element of the array and return as individual data 
// -individual data 
// - not return array
// let res2 = movies.forEach((data)=>{
//     console.log(data)
// })
// console.log(typeof res2)

//11. filter() - condititions can be applied 
// it is the method which iterates and return the array elements based on condition
let nums = [1,2,3,4,5,6,7,8,9,0]
// let res = nums.filter((ele)=>{
//     return ele % 2 !==0;
// })
// console.log(res)


//12. reduce()
//iterates the array and returns the single value
// it is the method which iterates through the array and return a single value 

//Trasing
//[1,2,3,4] = 10

// acc 0/1/3/6/10
//curval 1/2/3/4


// acc + curval
// 0+1 = 1
// 1+2 = 3
// 3+3 = 6
// 6+4 = 10



let res2 = nums.reduce((Acc,curVal)=>{
    return Acc+curVal
})
// console.log(res2)



// Destructuring of array
const[movie1,movie2,movie3,movie4,...movie] = movies
// console.log(movie1)
// console.log(movie3)
console.log(movies)