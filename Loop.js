const prompt = require('prompt-sync')();

// Take input from user
const n = parseInt(prompt("Enter a number: "));

let sum = 0;

// Loop from 1 to n
for (let i = 1; i <= n; i++) {
    sum += i;
}

console.log(`The sum of first ${n} natural numbers is: ${sum}`);
