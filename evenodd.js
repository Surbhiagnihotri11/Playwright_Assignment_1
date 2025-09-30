let numbers = [1, 2, 3, 4, 5, 6];

numbers.forEach(function callback(number, index, array) {
    if (number % 2 === 0) {
        console.log('Element ' + number + ' is even');
    } else {
        console.log('Element ' + number + ' is Odd');
    }
});

console.log('Original array:', numbers);