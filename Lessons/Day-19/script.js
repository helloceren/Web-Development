// Select an element by ID
let heading = document.getElementById("title");

console.log(heading);
// Output: <h1 id="title">Welcome</h1>

console.log(heading.textContent);
// Output: Welcome

// Change the text
heading.textContent = "Welcome to DOM";

console.log(heading.textContent);
// Output: Welcome to DOM

// Change CSS styles
heading.style.color = "blue";
heading.style.fontSize = "50px";
heading.style.textAlign = "center";

// Select an element by class
let paragraph = document.querySelector(".message");

console.log(paragraph);
// Output: <p class="message">Learning JavaScript DOM</p>

console.log(paragraph.textContent);
// Output: Learning JavaScript DOM

paragraph.textContent = "The paragraph has been updated.";

paragraph.style.color = "green";
paragraph.style.fontSize = "24px";

// Select an element by tag name
let button = document.querySelector("button");

console.log(button.textContent);
// Output: Click Me

button.textContent = "Start";

button.style.backgroundColor = "black";
button.style.color = "white";

// Select all list items
let lessons = document.querySelectorAll("li");

console.log(lessons);
// Output: NodeList(3)

console.log(lessons[0].textContent);
// Output: HTML

console.log(lessons[1].textContent);
// Output: CSS

console.log(lessons[2].textContent);
// Output: JavaScript