# Day 19 - DOM (Document Object Model)

## What is the DOM?

The DOM (Document Object Model) is a programming interface that allows JavaScript to access and manipulate HTML elements.

JavaScript can:
- Select HTML elements
- Read text content
- Change text content
- Change CSS styles
- Update web pages dynamically

---

# document

The `document` object represents the entire HTML document.

Example:

```javascript
console.log(document);
```

---

# getElementById()

Selects an HTML element by its ID.

HTML:

```html
<h1 id="title">Hello World</h1>
```

JavaScript:

```javascript
let heading = document.getElementById("title");

console.log(heading);
```

Output:

```html
<h1 id="title">Hello World</h1>
```

---

# textContent

`textContent` is used to read or change the text inside an HTML element.

Read the text:

```javascript
console.log(heading.textContent);
```

Output:

```text
Hello World
```

Change the text:

```javascript
heading.textContent = "Welcome to DOM";
```

Output:

```text
Welcome to DOM
```

---

# querySelector()

Selects the first HTML element that matches a CSS selector.

Select by ID:

```javascript
document.querySelector("#title");
```

Select by class:

```javascript
document.querySelector(".message");
```

Select by tag:

```javascript
document.querySelector("button");
```

---

# querySelectorAll()

Selects all HTML elements that match a CSS selector.

Example:

```javascript
let skills = document.querySelectorAll("li");

console.log(skills);
```

Output:

```text
NodeList(3)
```

Access elements by index:

```javascript
console.log(skills[0]);
console.log(skills[1]);
console.log(skills[2]);
```

Remember:

```text
0 = First element
1 = Second element
2 = Third element
```

---

# NodeList

A `NodeList` is a collection of HTML elements.

`querySelectorAll()` returns a NodeList.

Example:

```javascript
let paragraphs = document.querySelectorAll("p");
```

---

# style

The `style` property allows JavaScript to change CSS styles.

Example:

```javascript
heading.style.color = "blue";
```

---

# Change Text Color

```javascript
heading.style.color = "red";
```

---

# Change Font Size

```javascript
heading.style.fontSize = "40px";
```

Remember:

CSS:

```css
font-size: 40px;
```

JavaScript:

```javascript
fontSize
```

JavaScript uses **camelCase** for CSS properties.

---

# Change Text Alignment

```javascript
heading.style.textAlign = "center";
```

---

# Change Background Color

```javascript
card.style.backgroundColor = "#e3f2fd";
```

---

# Common DOM Methods

| Method | Description |
|---------|-------------|
| `getElementById()` | Selects an element by its ID |
| `querySelector()` | Selects the first matching element |
| `querySelectorAll()` | Selects all matching elements |

---

# Common Style Properties

| CSS Property | JavaScript Property |
|--------------|---------------------|
| color | color |
| font-size | fontSize |
| background-color | backgroundColor |
| text-align | textAlign |

---

# What I Learned Today

- Understood the DOM structure
- Selected elements by ID, class, and tag
- Used `getElementById()`
- Used `querySelector()`
- Used `querySelectorAll()`
- Learned what a NodeList is
- Read text using `textContent`
- Changed text using `textContent`
- Changed CSS with the `style` property
- Changed text color
- Changed font size
- Changed text alignment
- Changed background color

---

# Mini Project

**Project Name**

```text
19-Digital-Business-Card
```

## Project Goal

Create a digital business card using JavaScript DOM manipulation.

Features:

- Update the name
- Update the role
- Update the email
- Update the skills
- Change text colors
- Change font sizes
- Change the card background color