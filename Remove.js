// Initialize the array
let fruits = ["apple", "orange", "banana"];
console.log("Initial array:", fruits);

// push – Add to end
fruits.push("lemon");
console.log("After push('lemon'):", fruits);

// pop – Remove from end
fruits.pop();
console.log("After pop():", fruits);

// unshift – Add to start
fruits.unshift("mango");
console.log("After unshift('mango'):", fruits);

// shift – Remove from start
fruits.shift();
console.log("After shift():", fruits);

// splice – Remove 1 element at index 1
fruits.splice(1, 1);
console.log("After splice(1, 1):", fruits);

// splice – Insert 'grape' at index 1
fruits.splice(1, 0, "grape");
console.log("After splice(1, 0, 'grape'):", fruits);

// slice – Copy a portion (index 0 to 2, not including 2)
let slicedFruits = fruits.slice(0, 2);
console.log("Result of slice(0, 2):", slicedFruits);

// includes – Check if "apple" exists
let hasApple = fruits.includes("apple");
console.log("Array includes 'apple':", hasApple);

// includes – Check if "kiwi" exists
let hasKiwi = fruits.includes("kiwi");
console.log("Array includes 'kiwi':", hasKiwi);

// indexOf – Try to find a non-existing item
let index = fruits.indexOf("asdf");
console.log('Index of "asdf":', index);

// length – Get the length
let length = fruits.length;
console.log("Final length of fruits array:", length);
