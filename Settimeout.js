let count = 5;

function countdown() {
    if (count > 0) {
        console.log(count);
        count--;
        setTimeout(countdown, 1000); // call countdown again after 1 second
    } else {
        console.log("🎉 Time's up!");
    }
}

// Start the countdown
countdown();
