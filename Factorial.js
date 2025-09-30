const prompt = require('prompt-sync')();

// Program to find sum of natural numbers
const n = parseInt(prompt("Enter a number: "));

let sum = 0;

for (let i = 1; i <= n; i++) {
    sum = sum + i;
}

console.log(`The sum of first ${n} natural numbers is: ${sum}`);
