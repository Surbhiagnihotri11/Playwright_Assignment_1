let productPrices = [100, 45, 60, 30, 150, 20];

// Step 1: Apply 10% discount
let discountedPrices = productPrices.map(price => price * 0.9);

// Step 2: Find affordable products (< $50) without filter
let affordableProducts = [];
for (let i = 0; i < discountedPrices.length; i++) {
    if (discountedPrices[i] < 50) {
        affordableProducts.push(discountedPrices[i]);
    }
}

// Step 3: Calculate total cost of affordable products
let totalAffordableCost = affordableProducts.reduce((sum, price) => sum + price, 0);

console.log("Original Prices:", productPrices);
console.log("Discounted Prices:", discountedPrices);
console.log("Affordable Products (< $50):", affordableProducts);
console.log("Total Affordable Cost:", totalAffordableCost);
