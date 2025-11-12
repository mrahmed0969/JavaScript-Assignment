// Display a welcome message to the user
alert("Welcome to my JavaScript Assignment");

// Create a variable to store your name and display it
let myName = "Ahmed Raza";
console.log("My name is " + myName);

// Perform addition of two numbers
var num1 = 10;
var num2 = 5;
var sum = num1 + num2;
console.log("The sum is: " + sum);

// Legal variable names
var ahmedraza;
var ahmed_raza;
var ahmed1;
var $price;
var myVariableName;

// Illegal variable names:
// var 1ahmed;         // Can't start with a number
// var ahmed-raza;     // Hyphen not allowed
// var let;           // Reserved keyword
// var ahmed raza ;     // Space not allowed
// var @ahmed;         // Can't start with a special character (except _ or $)


// /Perform addition, subtraction, multiplication, and division
var a = 20;
var b = 4;

console.log("Addition: " + (a + b));
console.log("Subtraction: " + (a - b));
console.log("Multiplication: " + (a * b));
console.log("Division: " + (a / b));


//  Check if a number is even or odd
var number = 7;

if (number % 2 === 0) {
  console.log(number + " is Even");
} else {
  console.log(number + " is Odd");
}


// Increment and Decrement demonstration
var num = 5;

console.log("Original value: " + num);

console.log("++num = " + (++num)); // Pre-increment: adds 1 before using the value
console.log("num++ = " + (num++)); // Post-increment: uses current value, then adds 1
console.log("After num++ value = " + num);

console.log("--num = " + (--num)); // Pre-decrement: subtracts 1 before using the value
console.log("num-- = " + (num--)); // Post-decrement: uses value first, then subtracts 1
console.log("After num-- value = " + num);



// Combine first name and last name
var firstName2 = "Ahmed";
var lastName2 = "Raza";
var fullName = firstName2 + lastName2;
console.log("Hello, " + fullName + "!");


// Ask user for favorite color
var color = prompt("What is your favorite color?");
alert("Your favorite color is " + color );



// Check if a number is greater than 10
var numCheck = 15;

if (numCheck > 10) {
  console.log(numCheck + " is greater than 10");
}


// Compare 5 and "5" using == and ===
console.log(5 == "5");   // true → because == only compares *value*
console.log(5 === "5");  // false → because === compares *value and data type*



// Marks to Grade
var marks = +prompt("Enter your marks:");

if (marks >= 80 && marks <= 100) {
  alert("A Grade");
} else if (marks >= 60 && marks <= 79) {
  alert("B Grade");
} else if (marks >= 40 && marks <= 59) {
  alert("C Grade");
} else if (marks < 40) {
  alert("Fail");
} else {
  alert("Invalid input!");
}



// Bonus Task: Simple Calculator
var numA = +prompt("Enter first number:");
var numB = +prompt("Enter second number:");
var operator = prompt("Enter operator (+, -, *, /):");

if (operator === "+") {
  alert("Result = " + (numA + numB));
} else if (operator === "-") {
  alert("Result = " + (numA - numB));
} else if (operator === "*") {
  alert("Result = " + (numA * numB));
} else if (operator === "/") {
  alert("Result = " + (numA / numB));
} else {
  alert("Invalid operator!");
}
