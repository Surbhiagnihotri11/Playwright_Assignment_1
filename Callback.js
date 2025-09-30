function multiplyNumbers(number1, number2, callback) {
    const product = number1 * number2;      // calculate the product
    callback(product);                       // send the result to the callback
}

// Using the function to display the product
multiplyNumbers(4, 6, result => {
    console.log(`The product of the two numbers is: ${result}`);
});