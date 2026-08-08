const title = document.querySelector("h1");
const button = document.querySelector("button");

button.addEventListener("click", function () {
    console.log("Button clicked!");
    title.style.color = "white";
    title.style.backgroundColor = "blue";
});