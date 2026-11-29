let task = {
    title: "Study JavaScript"
};

function editTask(newTitle) {
    task.title = newTitle;
    console.log("Updated Task:", task.title);
}

editTask("Learn React");