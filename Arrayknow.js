// Create expenses array
let expenses = [1200, 450, 300, 2200, 750];

// Calculate total expenses
let totalExpenses = expenses.reduce((sum, expense) => sum + expense, 0);

// Find highest and lowest expenses
let highestExpense = Math.max(...expenses);
let lowestExpense = Math.min(...expenses);

console.log("Expenses:", expenses);
console.log("Total Expenses:", totalExpenses);
console.log("Highest Expense:", highestExpense);
console.log("Lowest Expense:", lowestExpense);
