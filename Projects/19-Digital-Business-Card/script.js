let name = document.getElementById("name");

let role = document.getElementById("role");

let email = document.querySelector(".email");

let skills = document.querySelectorAll("li");

// Change the name
name.textContent = "Emre Can";

// Change the role
role.textContent = "Computer Engineering Student";

// Change the email
email.textContent = "emrecan@example.com";

// Change the skills
skills[0].textContent = "HTML";
skills[1].textContent = "CSS";
skills[2].textContent = "JavaScript";

// Change the heading style
name.style.color = "blue";
name.style.fontSize = "40px";

// Change the role style
role.style.color = "gray";

// Change the email style
email.style.color = "green";

// Change the card background
let card = document.querySelector(".card");

card.style.backgroundColor = "#e3f2fd";