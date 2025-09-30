function checkPassword(password) {
  return password.length === 8
    ? "Password is valid!" 
    : "Password must be exactly 8 characters long.";
}

// Example usage:
let password = "mypwd123";  // Change this to test different passwords
console.log(checkPassword(password));
