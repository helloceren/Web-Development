const button = document.querySelector("button");
const title = document.querySelector("h1");

const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "orange",
    "purple",
    "pink"
];

button.addEventListener("click", function () {
    const backgroundIndex = Math.floor(Math.random() * colors.length);
    const titleIndex = Math.floor(Math.random() * colors.length);
    const buttonIndex = Math.floor(Math.random() * colors.length);
    const buttonTextIndex = Math.floor(Math.random() * colors.length);

    document.body.style.backgroundColor = colors[backgroundIndex];
    title.style.color = colors[titleIndex];

    button.style.backgroundColor = colors[buttonIndex];
    button.style.color = colors[buttonTextIndex];
    button.textContent = "Change Again!";
});