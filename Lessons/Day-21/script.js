// ===============================
// Lesson 1 - Basic Fetch
// ===============================

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => {
        console.log(response);
    });


// ===============================
// Lesson 2 - Convert Response to JSON
// ===============================

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        console.log(data);
    });


// ===============================
// Lesson 3 - Working with API Data
// ===============================

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {

        console.log(data);
        console.log(data[0]);
        console.log(data[0].name);
        console.log(data.length);

    });


// ===============================
// Lesson 4 - forEach()
// ===============================

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {

        data.forEach(user => {
            console.log(user.name);
        });

    });


// ===============================
// Lesson 5 - Async / Await
// ===============================

async function getUsers() {

    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const data = await response.json();

    console.log(data);

}

getUsers();


// ===============================
// Lesson 6 - Try / Catch
// ===============================

async function getUsersWithErrorHandling() {

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log(error);

    }

}

getUsersWithErrorHandling();


// ===============================
// Lesson 7 - HTTP Methods
// ===============================

// GET (Default)

fetch("https://jsonplaceholder.typicode.com/users");


// GET (Explicit)

fetch("https://jsonplaceholder.typicode.com/users", {
    method: "GET"
});


// POST

fetch("https://api.example.com/users", {
    method: "POST"
});


// PUT

fetch("https://api.example.com/users/1", {
    method: "PUT"
});


// DELETE

fetch("https://api.example.com/users/1", {
    method: "DELETE"
});