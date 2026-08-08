const title = document.querySelector("h1");
const button = document.querySelector("button");

button.addEventListener("click", function() {
    console.log("Button clicked!");
    title.textContent = "JavaScript is Awesome!";
});