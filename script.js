//The initial numbers that must be verified
const n1 = 10;
const n2 = 15;
const n3 = 20;
const n4 = 5;
let age;
// part1 math problems
// Check if all numbers are divisible by 5
console.log("All numbers are divisible by 5");
console.log(n1%5,n2%5,n3%5,n4%5);

// check if the first number is larger than the second number
console.log("is the first number larger than the second number")
console.log(n1>n4);

// Arithmetic chain
// substract the first number from the second number
console.log(n2-n1);

// multiply the result by the third number
console.log((n2-n1)*n3);

// find the reminder of dividing the result by the fourth number
console.log(((n2-n1)*n3)%n4);

//change the that isOver25 calculate so that we do not need to use (!) operator
const under25 = age < 25;
console.log(" age isunder25 ");

// part2 practical math
// cross country road trip
const distance = 1500;
const fuelbudget = 175;
const fuelcost = 3;
//speed miles for gallon
let mph55 = 30;
let mph60 = 28;
let mph75 = 23;
// how many gallons of fuel u need for the trip