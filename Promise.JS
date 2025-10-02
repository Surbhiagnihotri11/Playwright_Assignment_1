function firstPromise(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newData = data + ' -> first';
      resolve(newData);
    }, 3000); // simulate delay
  });
}

function secondPromise(data) {
  return new Promise((resolve) => {
    const newData = data + ' -> second';
    resolve(newData);
  });
}

async function process() {
  try {
    const result1 = await firstPromise("start");
    console.log("Step 1:", result1);

    const result2 = await secondPromise(result1);
    console.log("Step 2:", result2);

    console.log("End of chain:", result2);
  } catch (error) {
    console.error("Error:", error);
  }
}

process();
