# Day 16 - JavaScript Conditions & Loops

## Topics Covered

- if
- else
- else if
- switch
- Comparison Operators
- Logical Operators
- for loop
- while loop
- do...while loop
- break
- continue

---

# if Statement

The `if` statement executes a block of code only when a condition is `true`.

```javascript
let age = 20;

if (age >= 18) {
    console.log("Adult");
}
```

---

# if...else

The `else` block runs when the condition is `false`.

```javascript
let age = 15;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
```

---

# else if

Use `else if` to check multiple conditions.

```javascript
let score = 82;

if (score >= 90) {
    console.log("Grade A");
} else if (score >= 80) {
    console.log("Grade B");
} else if (score >= 70) {
    console.log("Grade C");
} else {
    console.log("Failed");
}
```

---

# Comparison Operators

| Operator | Description |
|----------|-------------|
| == | Equal |
| === | Strict Equal (value and type) |
| != | Not Equal |
| !== | Strict Not Equal |
| > | Greater Than |
| < | Less Than |
| >= | Greater Than or Equal |
| <= | Less Than or Equal |

Example:

```javascript
console.log(10 > 5);      // true
console.log(10 == "10");  // true
console.log(10 === "10"); // false
```

---

# Logical Operators

## AND (&&)

Returns `true` if both conditions are true.

```javascript
let age = 20;
let hasID = true;

if (age >= 18 && hasID) {
    console.log("Access Granted");
}
```

---

## OR (||)

Returns `true` if at least one condition is true.

```javascript
let isWeekend = true;
let isHoliday = false;

if (isWeekend || isHoliday) {
    console.log("No School");
}
```

---

## NOT (!)

Reverses a boolean value.

```javascript
let loggedIn = false;

if (!loggedIn) {
    console.log("Please Login");
}
```

---

# switch Statement

The `switch` statement is useful when checking one variable against multiple values.

```javascript
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid Day");
}
```

---

# for Loop

Use a `for` loop when you know how many times the loop should run.

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

---

# while Loop

Runs as long as the condition is true.

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
```

---

# do...while Loop

Runs the code at least once before checking the condition.

```javascript
let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 5);
```

---

# break

Stops the loop immediately.

```javascript
for (let i = 1; i <= 10; i++) {

    if (i === 6) {
        break;
    }

    console.log(i);
}
```

Output:

```
1
2
3
4
5
```

---

# continue

Skips the current iteration and continues with the next one.

```javascript
for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue;
    }

    console.log(i);
}
```

Output:

```
1
2
4
5
```

---

# Best Practices

- Prefer `===` and `!==` over `==` and `!=`.
- Keep conditions simple and readable.
- Use meaningful variable names.
- Always update loop variables to avoid infinite loops.
- Use `for` when the number of iterations is known.
- Use `while` when the number of iterations is unknown.
- Use `switch` when comparing one variable against multiple fixed values.

---

# Summary

Today you learned:

- Making decisions with `if`, `else`, and `else if`
- Comparing values using comparison operators
- Combining conditions using logical operators
- Using `switch` for multiple choices
- Repeating code with `for`, `while`, and `do...while`
- Controlling loops with `break` and `continue`

These concepts are the foundation of JavaScript logic and will be used in almost every future project.
