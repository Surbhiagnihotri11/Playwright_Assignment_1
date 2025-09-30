// Original course string
let course = 'Playwright training 2025';

// Split course string into individual characters
let x = course.split('');
console.log('Split characters:', x);

// Array of dates in "year-month-day" format
const dates = ["2024-1-10", "2025-2-20", "2026-3-30"];

// Function to convert "year-month-day" to "day/month/year"
function formatDates(element) {
    const parts = element.split("-");  // split into [year, month, day]
    return `${parts[2]}/${parts[1]}/${parts[0]}`;  // return "day/month/year"
}

// Map the dates array to formatted dates
const formattedDates = dates.map(formatDates);

// Print the formatted dates
console.log('Formatted dates:', formattedDates);
