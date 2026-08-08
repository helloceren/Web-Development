# Day 10 - Pseudo Elements & CSS Effects

## 📚 Topics Covered

* Pseudo Elements (`::before`, `::after`)
* `content`
* `opacity`
* `cursor`
* `filter`

---

# 1. Pseudo Elements

Pseudo Elements allow us to create virtual elements using CSS without changing the HTML.

### `::before`

Adds content before an element.

```css
h1::before{
    content: "⭐ ";
}
```

### `::after`

Adds content after an element.

```css
h1::after{
    content: " 🔥";
}
```

---

# 2. content

The `content` property is required for `::before` and `::after`.

```css
h1::before{
    content: "NEW";
}
```

It can contain:

* Text
* Emojis
* Symbols

---

# 3. opacity

Controls the transparency of an element.

```css
opacity: 1;
```

Fully visible.

```css
opacity: 0.5;
```

50% transparent.

```css
opacity: 0;
```

Invisible, but still exists in the page.

---

# 4. cursor

Changes the mouse cursor.

```css
cursor: pointer;
```

Common values:

* `default`
* `pointer`
* `text`
* `wait`
* `not-allowed`

---

# 5. filter

Applies visual effects to an element.

### Grayscale

```css
filter: grayscale(100%);
```

### Blur

```css
filter: blur(3px);
```

### Brightness

```css
filter: brightness(80%);
```

Multiple filters:

```css
filter: grayscale(100%) brightness(80%);
```

---

# Mini Project

Project Name:

```
Pseudo-Elements-Card
```

Topics used:

* `::before`
* `::after`
* `content`
* `filter`
* `cursor`
* `opacity`
* `position`
* `z-index`

---

# Notes

* `::before` adds content before an element.
* `::after` adds content after an element.
* `content` is required for pseudo elements.
* `opacity` affects the entire element.
* `filter` creates visual effects.
* `cursor` changes the mouse pointer.
* Use `position: relative;` on the parent and `position: absolute;` on pseudo elements for positioning.
* If a pseudo element is hidden behind another element, use `z-index` to bring it to the front.
