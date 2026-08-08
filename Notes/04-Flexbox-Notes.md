# Flexbox Notes

## Display Flex

```css
.container{
    display: flex;
}
```

`display: flex` → Places items in a flexible layout.

## Flex Direction

```css
.container{
    flex-direction: row;
}
```

`row` → Horizontal layout.

`column` → Vertical layout.

## Justify Content

```css
.container{
    justify-content: center;
}
```

Controls horizontal alignment.

`flex-start` → Beginning.

`center` → Center.

`flex-end` → End.

`space-between` → Equal space between items.

`space-around` → Space around items.

`space-evenly` → Equal space everywhere.

## Align Items

```css
.container{
    align-items: center;
}
```

Controls vertical alignment.

`flex-start` → Top.

`center` → Center.

`flex-end` → Bottom.

`stretch` → Stretches items.

## Gap

```css
.container{
    gap: 20px;
}
```

`gap` → Adds space between flex items.
### Default Behavior

Without `display: flex`, block elements are displayed vertically.

With `display: flex`, child elements are displayed horizontally (`row`) by default.