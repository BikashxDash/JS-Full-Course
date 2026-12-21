// premitive

// 7 types: string, number, boolean, null, undefined, symbol, bigint

const score = 100
const scoreValue = 100.0

const isLoggedIn = false
const outsideTemp = null
let user;

const id = Symbol('123')
const anotherId = Symbol('123')

// console.log(id === anotherId); 

const bigNumber = 34567890123n

// reference (non-primitive)

// objects, arrays, functions 

const heros = ['shaktiman', 'naagraj', 'doga'] 
let myObj = {
    name: "Bikash",
    age: 22,
}

const myFunction = function() {
    console.log("Hello World");
}

// console.log(typeof bigNumber);


// #################################

// Stack (primitive types), Heap (reference types)

let myYouTubename = "Bikash YT"

let anotherName = myYouTubename
anotherName = "Coffee with Bikash"

// console.log(anotherName);
// console.log(myYouTubename);

let userOne = { name: "Bikash", age: 22 }
let userTwo = userOne
userTwo.age = 23

console.log(userOne.age);
console.log(userTwo.age);