# CSS Notes

## CSS Syntax

```css
selector{
    property: value;
}
```

`selector` → Selects HTML elements.

`property` → CSS property.

`value` → Property value.

## Internal CSS

```html
<style>

h1{
    color: blue;
}

</style>
```

Written inside the `<style>` tag.

Usually placed inside `<head>`.

## Selectors

### Element Selector

```css
h1{
    color: blue;
}
```

Selects all matching HTML elements.

### Class Selector

```css
.box{
    background-color: lightblue;
}
```

Starts with `.`

Can be reused on multiple elements.

## Basic Properties

```css
h1{
    color: navy;
    background-color: lightgray;
    font-size: 32px;
    font-family: Arial;
    text-align: center;
}
```

`color` → Text color.

`background-color` → Background color.

`font-size` → Text size.

`font-family` → Font family.

`text-align` → Text alignment.