# CSS Grid Basics

## What is CSS Grid?

CSS Grid is a **two-dimensional layout system** that allows you to create rows and columns. Unlike Flexbox, Grid can control both directions at the same time.

---

## Properties Learned

### 1. `display: grid`

Turns an element into a Grid container.

```css
.container{
    display: grid;
}
```

---

### 2. `grid-template-columns`

Defines the number and width of columns.

```css
grid-template-columns: 200px 200px 200px;
```

Using the `fr` unit:

```css
grid-template-columns: 1fr 1fr 1fr;
```

Or with `repeat()`:

```css
grid-template-columns: repeat(3, 1fr);
```

---

### 3. `grid-template-rows`

Defines the height of rows.

```css
grid-template-rows: 150px 150px;
```

---

### 4. `gap`

Adds space between rows and columns.

```css
gap: 20px;
```

Different row and column spacing:

```css
gap: 30px 10px;
```

---

### 5. `fr`

Represents a fraction of the available space.

Example:

```css
grid-template-columns: 1fr 2fr 1fr;
```

The middle column is twice as wide as the others.

---

### 6. `repeat()`

Repeats the same value multiple times.

```css
repeat(3, 1fr)
```

Instead of writing:

```css
1fr 1fr 1fr
```

---

## Mini Example

```css
.container{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: 150px 150px;
    gap: 30px 10px;
}
```

---

## Summary

✅ Learned how to create a Grid container.

✅ Created columns and rows.

✅ Used the `fr` unit for flexible layouts.

✅ Added spacing with `gap`.

✅ Simplified code using `repeat()`.

---

## Next Lesson

**Day 12 – Advanced CSS Grid & Product Cards**

Topics:

* CSS Grid Practice
* Product Card Layout
* Responsive Grid
* Hover Effects
* Real Project

---

# Mini Project – Colorful Grid Layout

## Project Goal

Build a colorful grid layout using the CSS Grid concepts learned in Day 11.

### Features

- 3-column Grid layout
- 2 Grid rows
- `repeat()` function
- `fr` unit
- `gap`
- Rounded corners
- Box shadows
- Hover animation
- Flexbox for centering text
- Different colors for each card

### What I Practiced

- Creating a Grid container
- Combining Grid and Flexbox
- Using `transform` and `transition`
- Styling cards with `border-radius` and `box-shadow`
- Creating a clean and organized layout

### Problems I Solved

- Fixed `box="1"` by changing it to `class="box"`.
- Fixed `<meta class="UTF-8">` to `<meta charset="UTF-8">`.
- Learned why `display: flex` should not be applied to the `body`.
- Centered text correctly using Flexbox inside each Grid item.

### Technologies

- HTML5
- CSS3
- CSS Grid
- Flexbox

### Result

Created a colorful and interactive Grid layout using only the CSS concepts learned up to Day 11.
