# HTML Notes

## HTML Structure

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Page Title</title>
</head>

<body>

</body>
</html>
```

`<!DOCTYPE html>` → Defines an HTML5 document.

`<html>` → Root element.

`<head>` → Contains page information.

`<body>` → Contains visible content.

## Headings

```html
<h1>Main Heading</h1>
<h2>Sub Heading</h2>
```

`<h1>` → Largest heading.

`<h6>` → Smallest heading.

Use one `<h1>` per page.

## Paragraph

```html
<p>This is a paragraph.</p>
```

`<p>` → Creates a paragraph.

## Links

```html
<a href="https://example.com">Visit Website</a>
```

`href` → Destination URL.

## Images

```html
<img src="image.jpg" alt="Image Description">
```

`src` → Image path.

`alt` → Alternative text.

## Lists

```html
<ul>
    <li>HTML</li>
    <li>CSS</li>
</ul>

<ol>
    <li>Step 1</li>
    <li>Step 2</li>
</ol>
```

`<ul>` → Unordered list.

`<ol>` → Ordered list.

`<li>` → List item.

## Tables

```html
<table>
    <tr>
        <th>Name</th>
        <th>Age</th>
    </tr>

    <tr>
        <td>John</td>
        <td>20</td>
    </tr>
</table>
```

`<table>` → Creates a table.

`<tr>` → Table row.

`<th>` → Table heading.

`<td>` → Table data.

`colspan` → Merges columns.

`rowspan` → Merges rows.

## Forms

```html
<form>
    <input>
    <label>
    <textarea></textarea>
    <select>
        <option></option>
    </select>
    <button>Submit</button>
</form>
```

`<form>` → Form container.

`<input>` → Input field.

`<label>` → Input label.

`<textarea>` → Multi-line input.

`<select>` → Drop-down list.

`<option>` → Drop-down option.

`<button>` → Clickable button.

## Semantic HTML

```html
<header></header>
<nav></nav>
<main></main>
<section></section>
<article></article>
<aside></aside>
<footer></footer>
```

`<header>` → Page header.

`<nav>` → Navigation.

`<main>` → Main content.

`<section>` → Section.

`<article>` → Independent content.

`<aside>` → Sidebar.

`<footer>` → Page footer.

## nav tag

`<nav>` stands for **navigation**.

It is used to define the navigation section of a website, such as menus and links.

Example:

```html
<nav>
    <a href="#">Home</a>
    <a href="#">About</a>
</nav>