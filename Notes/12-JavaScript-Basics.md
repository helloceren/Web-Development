# Day 14 - JavaScript Basics

## What is JavaScript?

JavaScript is a programming language used to make web pages interactive. While HTML creates the structure and CSS styles the page, JavaScript adds behavior and functionality.

Example:
```javascript
console.log("Hello, JavaScript!");
```

---

## Adding JavaScript to HTML

JavaScript is usually linked at the bottom of the `<body>` element.

```html
<script src="script.js"></script>
```

This ensures that the HTML is loaded before the JavaScript code runs.

---

## console.log()

`console.log()` prints information to the browser's Developer Console. It is commonly used for testing and debugging.

Example:

```javascript
console.log("Hello, JavaScript!");
console.log(2026);
console.log(true);
console.log(15 + 10);
```

Output:

```
Hello, JavaScript!
2026
true
25
```

---

## Variables

Variables are used to store data.

### let

Use `let` for values that can change.

```javascript
let city = "New York";
console.log(city);

city = "Los Angeles";
console.log(city);
```

Output:

```
New York
Los Angeles
```

---

### const

Use `const` for values that should not be reassigned.

```javascript
const country = "USA";

console.log(country);
```

Trying to change a constant will cause an error.

```javascript
// country = "Canada";
```

---

## Data Types

### String

Stores text.

```javascript
let name = "Emre";
```

---

### Number

Stores numbers.

```javascript
let age = 20;
let result = 50 + 25;
```

---

### Boolean

Stores `true` or `false`.

```javascript
let isStudent = true;
```

---

## alert()

Displays a message in a popup window.

```javascript
alert("Welcome!");
```

Example:

```javascript
let name = "Emre";

alert(name);
```

---

## prompt()

Gets input from the user.

```javascript
let userName = prompt("What is your name?");
```

The entered value is stored in the variable.

---

## Using prompt() and alert() Together

```javascript
let userName = prompt("What is your name?");

alert("Hello, " + userName + "!");
console.log("User's name is: " + userName);
```

---

# Project - JavaScript Introduction

## Objective

Practice the basic JavaScript concepts learned in this lesson.

### Concepts Used

- Linking JavaScript to HTML
- console.log()
- let
- const
- String
- Number
- Boolean
- alert()
- prompt()

### Example

```javascript
console.log("Hello, JavaScript!");

let city = "New York";
console.log(city);

city = "Los Angeles";
console.log(city);

const country = "USA";
console.log(country);

let userName = prompt("What is your name?");

alert("Hello, " + userName + "!");
console.log("User's name is: " + userName);
```

---

# Key Points

- JavaScript makes web pages interactive.
- Use `console.log()` for debugging.
- Use `let` for variables that may change.
- Use `const` for variables that should not be reassigned.
- Strings store text.
- Numbers store numeric values.
- Booleans store `true` or `false`.
- `alert()` displays a popup message.
- `prompt()` collects input from the user.
- Meaningful variable names improve code readability.