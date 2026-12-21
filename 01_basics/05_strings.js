const name = "Bikash"
const age = 21

// console.log("My name is " + name + " and I am " + age + " years old.")

console.log(`My name is ${name} and I am ${age} years old.`)

const gameName = new String("Minecraft-Java Edition")

// console.log(typeof gameName)
// console.log(gameName.length)
// console.log(gameName.toLowerCase())
// console.log(gameName.charAt(2))
// console.log(gameName.indexOf('T'))

const newString = gameName.substring(0, 4)
const anotherString = gameName.slice(-7, 4)
const newString2 = "  Bikash  "
// console.log(newString)
// console.log(anotherString)
// console.log(newString2.trim())

const url = "https://bikash.com/bikash%20dash"

// console.log(url.replace('%20', '-'))
// console.log(url.includes('bikash'))

console.log(gameName.split('-'))