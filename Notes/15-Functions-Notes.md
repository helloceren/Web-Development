# Day 17 - Functions

## What is a Function?
- A function is a reusable block of code.
- Functions help avoid repeating the same code.
- A function runs only when it is called.

### Basic Syntax

```javascript
function greet() {
    console.log("Hello");
}

greet();
```

---

## Function Parameters
- Parameters allow a function to receive values.
- Values passed to a function are called arguments.

```javascript
function greetUser(name) {
    console.log("Hello " + name);
}

greetUser("Alice");
```

---

## Multiple Parameters
- A function can receive more than one parameter.

```javascript
function introduce(name, age) {
    console.log(name);
    console.log(age);
}

introduce("Alice", 25);
```

---

## Return
- `return` sends a value back from a function.
- The returned value can be stored in a variable or used in expressions.

```javascript
function add(a, b) {
    return a + b;
}

let result = add(5, 3);
console.log(result);
```

---

## console.log() vs return

### console.log()
- Prints a value to the console.
- Does NOT return a value.

### return
- Returns a value from the function.
- Can be stored in a variable or used later.

---

## Local Scope
- A local variable exists only inside the function where it is declared.
- It cannot be accessed outside the function.

```javascript
function test() {
    let name = "Ceren";
    console.log(name);
}
```

---

## Global Scope
- A global variable is declared outside any function.
- It can be accessed anywhere in the program.

```javascript
let student = "Ceren";

function showStudent() {
    console.log(student);
}
```

---

## Boolean Functions
- A function can return `true` or `false`.

```javascript
function isEven(number) {
    return number % 2 === 0;
}
```

---

## Mini Project
**BMI Calculator**

Formula:

```text
BMI = weight / (height × height)
```

Categories:
- BMI < 18.5 → Underweight
- BMI < 25 → Normal
- BMI < 30 → Overweight
- BMI ≥ 30 → Obese

---

## Summary
- Functions
- Function Calling
- Parameters
- Multiple Parameters
- Return
- console.log() vs return
- Local Scope
- Global Scope
- Boolean Functions
- BMI Calculator Project