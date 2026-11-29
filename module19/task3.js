let tasks = [
    { title: "Study", done: true },
    { title: "Coding", done: false },
    { title: "Reading", done: true }
];

function clearCompleted() {
    tasks = tasks.filter(task => !task.done);

    console.log("Remaining Tasks:");
    console.log(tasks);
}

clearCompleted();