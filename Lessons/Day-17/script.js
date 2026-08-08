// Functions

function greet() {

    console.log("Hello");
}

greet();


// Function Calling

function sayHello() {

    console.log("Hello");
}

console.log("A");
sayHello();
console.log("B");


// Parameters

function greetUser(name) {

    console.log("Hello, " + name + "! Welcome to Day 17 of our lessons.");
}

greetUser("Alice");
greetUser("Bob");
greetUser("Charlie");


// Multiple Parameters

function introduceHero(name, age) {

    console.log(name);
    console.log(age);
    console.log("Hello, my name is " + name + " and I am " + age + " years old.");
}

introduceHero("Alice", 25);


// Number Parameters

function multiplyNumbers(num1, num2) {

    console.log(num1 * num2);
}

multiplyNumbers(5, 10);


// Return

function add(a, b) {

    return a + b;
}

console.log(add(2, 3));
console.log(add(2, 3) + 10);


// console.log() vs return

function addWithoutReturn(a, b) {

    console.log(a + b);
}

let result = addWithoutReturn(5, 3);
console.log(result);


// Local Scope

function localExample() {

    let name = "Ceren";
    console.log(name);

}

localExample();

// name only exists inside the function.
// console.log(name); // ReferenceError


// Global Scope

let student = "Ceren";

function globalExample() {

    console.log(student);
}

globalExample();
console.log(student);

// student exists everywhere because it is global.


// Return Example

function square(number) {

    return number * number;
}

console.log(square(5));


// Boolean Function

function isEven(number) {

    if (number % 2 === 0) {
        return true;
    }

    return false;
}

console.log(isEven(6));
console.log(isEven(7));