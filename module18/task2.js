async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        const users = await response.json();

        let html = "<ul>";

        users.forEach(user => {
            html += `<li>${user.name}</li>`;
        });

        html += "</ul>";

        console.log(html);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

getUsers();