// 1. Function to add two numbers
function addTwoNumbers(x, y) {
    return x + y;
}
console.log("Sum:", addTwoNumbers(12, 8));


// 2. Function to print a welcome message
function greetPerson(name) {
    console.log("Welcome to Prolifics, " + name + "!");
}
greetPerson("Surbhi");
greetPerson("Hema");


// Surbhi
// 3. Function to return the first element of an array
function firstElement(arr) {
    return arr.length > 0 ? arr[0] : "Array is empty";
}
console.log("First element:", firstElement(["Prolifics", "Surbhi", "Hema"]));


// 4. Function to check if a number is even or odd
function checkEvenOdd(num) {
    return num % 2 === 0 ? num + " is Even" : num + " is Odd";
}
console.log(checkEvenOdd(15));
console.log(checkEvenOdd(28));


// 5. Function to calculate factorial using recursion
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}
console.log("Factorial of 5:", factorial(5));


// 6. Function to find common elements in two arrays
function commonElements(arr1, arr2) {
    return arr1.filter(item => arr2.includes(item));
}
let team1 = ["Surbhi", "Hema", "Anil", "Prolifics"];
let team2 = ["Hema", "Raj", "Prolifics", "Divya"];
console.log("Common:", commonElements(team1, team2));


// 7. Function to reverse a string
function reverseText(str) {
    return str.split("").reverse().join("");
}
console.log("Reverse:", reverseText("Prolifics"));
console.log("Reverse:", reverseText("Surbhi"));
console.log("Reverse:", reverseText("Hema"));
