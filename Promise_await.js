async function process() {
    // First step: wait 2 seconds and append '-> first'
    const result1 = await new Promise((resolve) => {
        setTimeout(() => {
            resolve('start -> first');
        }, 2000);
    });
    console.log(result1);

    // Second step: wait 3 seconds and append '-> second'
    const result2 = await new Promise((resolve) => {
        setTimeout(() => {
            resolve(result1 + ' -> second');
        }, 3000);
    });
    console.log('result2 is: ' + result2);
    console.log(result2);

    // Third step: wait 4 seconds and append '-> third'
    const result3 = await new Promise((resolve) => {
        setTimeout(() => {
            resolve(result2 + ' -> third');
        }, 4000);
    });
    console.log(result3);
}

// Run the process
process();
