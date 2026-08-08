# Day 12 - CSS Grid Advanced

## CSS Grid Advanced

### grid-column

The `grid-column` property defines how many columns a grid item should span.

**Syntax**

```css
grid-column: span 2;
```

- `span` specifies how many columns the item will cover.
- `span 2` makes the element occupy 2 columns.
- By default, every grid item occupies 1 column.

**Example**

```css
.one{
    grid-column: span 2;
}
```

---

### grid-row

The `grid-row` property defines how many rows a grid item should span.

**Syntax**

```css
grid-row: span 2;
```

- `span 2` makes the element occupy 2 rows.
- It is useful for creating larger grid items.

**Example**

```css
.one{
    grid-row: span 2;
}
```

---

### repeat()

The `repeat()` function is used to avoid writing the same value multiple times.

Without `repeat()`:

```css
grid-template-columns: 1fr 1fr 1fr;
```

With `repeat()`:

```css
grid-template-columns: repeat(3, 1fr);
```

- The first value is the number of repetitions.
- The second value is the size of each column.
- It makes the code cleaner and easier to read.

---

### minmax()

The `minmax()` function sets the minimum and maximum size of a grid column.

**Syntax**

```css
minmax(200px, 1fr)
```

- Minimum width: `200px`
- Maximum width: `1fr`

The column will never be smaller than `200px`, but it can grow to fill the available space.

---

### auto-fit

The `auto-fit` keyword automatically adjusts the number of columns based on the available screen width.

**Syntax**

```css
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
```

**Advantages**

- Creates responsive layouts.
- Automatically wraps items to the next row.
- Reduces the need for Media Queries.

---

### place-content

The `place-content` property aligns the entire grid content both horizontally and vertically.

**Syntax**

```css
place-content: center;
```

It is the shorthand for:

```css
justify-content: center;
align-content: center;
```

**Note**

If the grid already fills all available space (for example, using `1fr`), this property may not have any visible effect.

---

## Responsive Grid Layout

One of the most common responsive Grid layouts is:

```css
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
```

This layout automatically changes the number of columns depending on the screen size.

Example:

- Desktop → 4 columns
- Tablet → 2 columns
- Mobile → 1 column

This makes the layout responsive without writing Media Queries.

---

# Project Notes

## Project Name

Responsive-Product-Cards

## Project Goal

Build a responsive product card layout using CSS Grid and apply Grid concepts in a real project.

## Features Used

- CSS Grid
- `display: grid`
- `grid-template-columns`
- `grid-column`
- `repeat()`
- `minmax()`
- `auto-fit`
- `gap`
- Flexbox
- `box-shadow`
- `border-radius`
- `transition`
- `transform`
- `:hover`

## What I Learned

- I learned how to create responsive layouts using CSS Grid.
- I learned how to use the `repeat()` function to write cleaner code.
- I learned how to use `minmax()` to define flexible column sizes.
- I learned how `auto-fit` automatically adjusts the number of columns based on screen size.
- I learned how to combine CSS Grid and Flexbox in the same project.
- I created responsive product cards with hover effects and smooth transitions.
- I improved my understanding of modern responsive web design.

---

# Day 12 Summary

Today I learned advanced CSS Grid concepts such as `grid-column`, `grid-row`, `repeat()`, `minmax()`, `auto-fit`, and `place-content`. I applied these concepts by building a **Responsive Product Cards** project. This project helped me understand how CSS Grid and Flexbox work together to create clean, responsive, and modern web layouts.