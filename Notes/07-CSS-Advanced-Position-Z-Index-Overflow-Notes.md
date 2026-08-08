# CSS Advanced (Position, Z-Index, Overflow)

## Position

### static
- Default position.
- Elements stay in the normal document flow.
- `top`, `right`, `bottom`, and `left` do not work.

### relative
- Moves relative to its original position.
- Keeps its original space.
- Often used as a reference for `absolute` elements.

### absolute
- Removed from the normal document flow.
- Positioned relative to the nearest positioned parent.
- If there is no positioned parent, it is positioned relative to the viewport.

### fixed
- Positioned relative to the viewport.
- Stays in the same place while scrolling.
- Commonly used for floating buttons.

### sticky
- Behaves like `relative` until scrolling reaches a specified position.
- Then sticks to the viewport.
- Commonly used for sticky navigation bars.

---

## Z-Index

- Controls the stacking order of overlapping elements.
- A higher `z-index` value appears in front of a lower one.
- Works on positioned elements.

Example:

```css
.box{
    position: relative;
    z-index: 10;
}
```

---

## Overflow

### visible
- Default value.
- Overflowing content remains visible.

### hidden
- Hides overflowing content.

### scroll
- Always displays scrollbars.

### auto
- Displays scrollbars only when needed.

---

## Summary

- `static` → Default position.
- `relative` → Moves from its original position.
- `absolute` → Removed from the normal flow.
- `fixed` → Stays fixed on the screen.
- `sticky` → Sticks while scrolling.
- `z-index` → Controls stacking order.
- `overflow` → Controls overflowing content.

---

## Transform, Transition & Card Effects

### transform

- Elements can be moved, rotated, scaled, or skewed.
- Does not affect the normal document flow.

Examples:

```css
transform: translateY(-10px);