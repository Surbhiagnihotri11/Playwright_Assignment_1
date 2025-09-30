const prompt = require('prompt-sync')();

// Take operator input
const operator = prompt("Enter operator (+, -, *, /): ");

// Take number inputs
const num1 = parseFloat(prompt("Enter first number: "));
const num2 = parseFloat(prompt("Enter second number: "));

let result;

// Perform operation
if (operator === "+") {
    result = num1 + num2;
} else if (operator === "-") {
    result = num1 - num2;
} else if (operator === "*") {
    result = num1 * num2;
} else if (operator === "/") {
    if (num2 !== 0) {
        result = num1 / num2;
    } else {
        result = "Error! Division by zero.";
    }
} else {
    result = "Invalid operator!";
}

// Output result
console.log(`You entered: ${num1} ${operator} ${num2}`);
console.log(`Result = ${result}`);
