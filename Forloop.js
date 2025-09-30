const prompt = require('prompt-sync')();

// Program to find sum of natural numbers using while loop
const n = parseInt(prompt("Enter a number: "));

let sum = 0;
let i = 1;

while (i <= n) {
    sum = sum + i;
    i++;
}

console.log(`The sum of first ${n} natural numbers is: ${sum}`);
