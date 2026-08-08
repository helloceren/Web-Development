# Day 20 - JavaScript Events

## What is an Event?

An event is an action that happens in a web page.

Examples:
- Clicking a button
- Typing on the keyboard
- Moving the mouse
- Writing inside an input

JavaScript can listen for these events and run code when they happen.

---

# addEventListener()

The `addEventListener()` method waits for an event and executes a function.

Syntax:

```javascript
element.addEventListener("event", function () {
    // code
});
```

Example:

```javascript
button.addEventListener("click", function () {
    console.log("Button clicked!");
});
```

---

# Click Event

The `click` event runs when the user clicks an element.

Example:

```javascript
button.addEventListener("click", function () {
    console.log("Clicked!");
});
```

---

# Changing Text

Use `textContent` to change an element's text.

Example:

```javascript
title.textContent = "Hello";
```

---

# Changing CSS with JavaScript

Use `style` to change CSS properties.

Example:

```javascript
title.style.color = "blue";
```

More examples:

```javascript
title.style.backgroundColor = "yellow";
title.style.fontSize = "40px";
button.style.color = "white";
```

Remember:

CSS:

```css
background-color
font-size
margin-top
```

JavaScript:

```javascript
backgroundColor
fontSize
marginTop
```

JavaScript uses **camelCase** for CSS properties.

---

# Input Event

The `input` event runs whenever the content of an input changes.

Example:

```javascript
const input = document.querySelector("input");

input.addEventListener("input", function () {
    console.log(input.value);
});
```

`value` returns the current text inside an input element.

---

# Keyboard Event

The `keydown` event runs when any key is pressed.

Example:

```javascript
document.addEventListener("keydown", function () {
    console.log("A key was pressed");
});
```

---

# Math.random()

`Math.random()` generates a random decimal number between **0** and **1**.

Example:

```javascript
Math.random();
```

Possible outputs:

```
0.15
0.62
0.98
```

---

# Math.floor()

`Math.floor()` removes the decimal part of a number.

Examples:

```javascript
Math.floor(3.9); // 3
Math.floor(7.2); // 7
```

---

# Random Array Item

Generate a random array index:

```javascript
const randomIndex = Math.floor(Math.random() * colors.length);
```

Get a random value:

```javascript
colors[randomIndex];
```

---

# Project

## Color Changer

Features:

- Change page background color
- Change title color
- Change button background color
- Change button text color
- Change button text
- Use random colors from an array

Concepts used:

- querySelector()
- addEventListener()
- click
- textContent
- style
- color
- backgroundColor
- Arrays
- Math.random()
- Math.floor()

---

# Summary

Today I learned:

- What events are
- click event
- input event
- keydown event
- addEventListener()
- textContent
- style
- value
- Math.random()
- Math.floor()
- How to build an interactive Color Changer project
