let age = 19;

function checkAge(age) {
    return age >= 18 ? true : false;
}

console.log(checkAge(age)); // Output: true

function checkWinner(isWinner) {
    return isWinner ? "You won!" : "Try again!";
}

console.log(checkWinner(false)); // Output: Try again!
