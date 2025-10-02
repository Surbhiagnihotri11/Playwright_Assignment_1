// Product prices
let productPrices = [100, 45, 60, 30, 150, 20];

// Apply 10% discount using map
let discountedPrices = productPrices.map(price => price * 0.9);

// Filter products priced below $50
let affordableProducts = discountedPrices.filter(price => price < 50);

// Calculate total cost of affordable products
let totalAffordableCost = affordableProducts.reduce((sum, price) => sum + price, 0);

console.log("Original Prices:", productPrices);
console.log("Discounted Prices:", discountedPrices);
console.log("Affordable Products (< $50):", affordableProducts);
console.log("Total Affordable Cost:", totalAffordableCost);
