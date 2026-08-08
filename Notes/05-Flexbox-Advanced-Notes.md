# Flexbox Advanced Notes

## Flex Wrap

```css
.container{
    flex-wrap: wrap;
}
```

`wrap` → Moves flex items to the next line if there is not enough space.

```css
.container{
    flex-wrap: nowrap;
}
```

`nowrap` → Keeps all items on a single line (default).

## Flex Grow

```css
.grow{
    flex-grow: 1;
}
```

`flex-grow` → Allows a flex item to grow and take up the remaining space.

- `0` → Default value (does not grow).
- `1` → Takes available free space.
- Higher values (`2`, `3`, ...) → Take proportionally more free space than lower values.

## Flex Shrink

```css
.box{
    flex-shrink: 0;
}
```

`flex-shrink` → Controls whether a flex item can shrink when space is limited.

- `1` → Default (can shrink).
- `0` → Prevents shrinking.
```

## Align Self

```css
.special{
    align-self: flex-end;
}
```

`align-self` → Changes the alignment of a single flex item.

- `flex-start` → Top
- `center` → Center
- `flex-end` → Bottom