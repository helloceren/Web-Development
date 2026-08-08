# Day 15 - JavaScript Operators

## Arithmetic Operators

Arithmetic operators are used to perform mathematical calculations.

| Operator | Description | Example |
|----------|-------------|---------|
| + | Addition | 10 + 5 |
| - | Subtraction | 10 - 5 |
| * | Multiplication | 10 * 5 |
| / | Division | 10 / 5 |
| % | Modulus (Remainder) | 10 % 3 |
| ** | Exponentiation | 2 ** 3 |

### Example

```javascript
let num1 = 20;
let num2 = 5;

let sum = num1 + num2;
let difference = num1 - num2;
let product = num1 * num2;
let quotient = num1 / num2;
let remainder = num1 % num2;
let power = num1 ** num2;

console.log(sum);
console.log(difference);
console.log(product);
console.log(quotient);
console.log(remainder);
console.log(power);
```

---

## Assignment Operators

Assignment operators update the value of a variable.

| Operator | Example | Same As |
|----------|---------|---------|
| = | x = 5 | Assign value |
| += | x += 5 | x = x + 5 |
| -= | x -= 5 | x = x - 5 |
| *= | x *= 5 | x = x * 5 |
| /= | x /= 5 | x = x / 5 |
| %= | x %= 5 | x = x % 5 |
| **= | x **= 2 | x = x ** 2 |

### Example

```javascript
let score = 10;

score += 5;
score -= 3;
score *= 2;
score /= 4;
score %= 3;
score **= 2;

console.log(score);
```

---

## Increment and Decrement

Increment increases a value by 1.

Decrement decreases a value by 1.

| Operator | Description |
|----------|-------------|
| ++ | Increase by 1 |
| -- | Decrease by 1 |

### Example

```javascript
let count = 5;

count++;
console.log(count);

count--;
console.log(count);
```

---

## Comparison Operators

Comparison operators compare two values and return **true** or **false**.

| Operator | Description |
|----------|-------------|
| == | Equal value |
| === | Equal value and equal type |
| != | Not equal |
| !== | Not equal value or type |
| > | Greater than |
| < | Less than |
| >= | Greater than or equal |
| <= | Less than or equal |

### Example

```javascript
let a = 10;
let b = 20;

console.log(a == b);
console.log(a != b);
console.log(a > b);
console.log(a < b);
console.log(a >= b);
console.log(a <= b);
```

---

## == vs ===

`==` compares only the value.

```javascript
5 == "5" // true
```

`===` compares both the value and the data type.

```javascript
5 === "5" // false
```

Always prefer `===` because it is more accurate.

---

## typeof Operator

The `typeof` operator returns the data type of a variable.

### Example

```javascript
let city = "Antalya";
let temperature = 30;
let isSunny = true;
let price = 19.99;

console.log(typeof city);
console.log(typeof temperature);
console.log(typeof isSunny);
console.log(typeof price);
```

Output:

```
string
number
boolean
number
```

---

# Project Notes - Calculator

## What I Learned

- Getting user input with `prompt()`
- Converting strings to numbers using `Number()`
- Performing basic arithmetic operations
- Displaying results with `console.log()`
- Displaying results with `alert()`
- Using variables to store calculations

## Key Takeaways

- `prompt()` always returns a string.
- Use `Number()` to convert user input into numbers.
- Store calculation results in variables before displaying them.
- Use meaningful variable names such as `sum`, `difference`, `product`, and `quotient`.
- `console.log()` is useful for debugging.
- `alert()` displays information to the user.