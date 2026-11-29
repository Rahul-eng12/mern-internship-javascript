const task1 = Promise.resolve("Success");

const task2 = Promise.reject("Failed");

const task3 = Promise.resolve("Completed");

Promise.allSettled([task1, task2, task3])
    .then(results => {
        results.forEach(result => {
            console.log(result.status);
        });
    });