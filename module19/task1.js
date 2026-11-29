let tasks = [
    { title: "Study", done: false },
    { title: "Coding", done: true },
    { title: "Reading", done: false }
];

function filterTasks(type) {
    let result = tasks;

    if (type === "Active") {
        result = tasks.filter(t => !t.done);
    }

    if (type === "Completed") {
        result = tasks.filter(t => t.done);
    }

    console.log(type, result);
}

filterTasks("All");
filterTasks("Active");
filterTasks("Completed");