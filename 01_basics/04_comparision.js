// console.log(5 > 3); // true
// console.log(5 < 3); // false
// console.log(5 >= 3); // true
// console.log(5 <= 3); // false

// console.log("2" > 1);
// console.log("02" > 1);

// console.log(null > 0);
// console.log(null >= 0);
// console.log(null == 0);
// console.log(null < 0);
// console.log(null <= 0);

// the reason is that an equality check (==) & comparision <= work differently.
// comparison operators convert null to a number, but equality operator does not. treating null as 0 in comparison, but not in equality check.

// console.log(undefined > 0);
// console.log(undefined < 0);
// console.log(undefined == 0);
// console.log(undefined >= 0);
// console.log(undefined <= 0);

//  ===

console.log("5" === 5); 