let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));

let sum = num1 + num2;
let difference = num1 - num2;
let product = num1 * num2;
let quotient = num1 / num2;

console.log("====CALCULATOR RESULTS====");
console.log("Addicion: " + sum);
console.log("Subtraction: " + difference);
console.log("Multiplication: " + product);
console.log("Division: " + quotient);

alert(
    "====CALCULATOR RESULTS====\n" +
    "Addicion: " + sum + "\n" +
    "Subtraction: " + difference + "\n" +
    "Multiplication: " + product + "\n" +
    "Division: " + quotient
)