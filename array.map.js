let numbers = [1, 2, 3, 4, 5, 6];

// 1. Using map() to calculate squares
let squares = numbers.map(num => {
    console.log(`Square of element ${num} is: ${num * num}`);
    return num * num;
});

// 2. Using filter() to find even numbers
let evenNumbers = numbers.filter(num => num % 2 === 0);
evenNumbers.forEach(num => {
    console.log(`Element ${num} is even`);
});

// 3. Using filter() to find odd numbers
let oddNumbers = numbers.filter(num => num % 2 !== 0);
oddNumbers.forEach(num => {
    console.log(`Element ${num} is odd`);
});