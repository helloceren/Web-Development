# Day 13 - Forms & Advanced HTML

## What is a Form?

The `<form>` element is used to collect user input. It is commonly used for login pages, registration forms, contact forms, surveys, and search bars.

```html
<form action="" method="post">

</form>
```

---

## Form Attributes

### action

Specifies where the form data will be sent after submission.

```html
<form action="/register">
```

---

### method

Specifies how the form data is sent.

```html
method="get"
```

- Sends data through the URL.
- Used for searches and filters.

```html
method="post"
```

- Sends data securely.
- Used for login, registration, passwords, and private information.

---

## Label

The `<label>` element describes an input field.

```html
<label for="full-name">Full Name</label>
```

---

## Input

The `<input>` element is used to receive user input.

```html
<input type="text">
```

---

## id and for

The `id` attribute uniquely identifies an element.

The `for` attribute connects a label to an input.

```html
<label for="email">Email</label>

<input
    type="email"
    id="email"
>
```

The value of `for` must match the value of `id`.

---

## Placeholder

Displays a short hint inside an input field.

```html
<input
    type="text"
    placeholder="Enter your full name"
>
```

---

## Required

Makes an input field mandatory.

```html
<input
    type="email"
    required
>
```

The browser prevents form submission if the field is empty.

---

# Input Types

## Text

Used for names and short text.

```html
<input type="text">
```

---

## Email

Accepts email addresses.

```html
<input type="email">
```

---

## Password

Hides typed characters.

```html
<input type="password">
```

---

## Number

Accepts numeric values.

```html
<input type="number">
```

---

## Date

Allows users to select a date.

```html
<input type="date">
```

---

## Telephone

Used for phone numbers.

```html
<input type="tel">
```

---

## Color

Displays a color picker.

```html
<input type="color">
```

---

## Range

Creates a slider.

```html
<input
    type="range"
    min="0"
    max="100"
>
```

---

## Checkbox

Allows multiple selections.

```html
<input type="checkbox">
```

---

## Radio

Allows only one selection within the same group.

```html
<input
    type="radio"
    name="gender"
>
```

All radio buttons in the same group must share the same `name`.

---

## Textarea

Used for multi-line text input.

```html
<textarea
    rows="5"
    cols="40"
></textarea>
```

---

## Select and Option

Creates a dropdown list.

```html
<select>

    <option>Turkey</option>
    <option>Germany</option>
    <option>Spain</option>

</select>
```

---

## Button

Creates clickable buttons.

```html
<button type="submit">Register</button>

<button type="reset">Reset</button>
```

### Button Types

- `submit` → Sends the form.
- `reset` → Clears all form fields.

---

## Fieldset

Groups related form elements.

```html
<fieldset>

</fieldset>
```

---

## Legend

Adds a title to a fieldset.

```html
<fieldset>

    <legend>Registration Form</legend>

</fieldset>
```

---

# Common Attributes

| Attribute | Description |
|-----------|-------------|
| `action` | Specifies where the form data is sent |
| `method` | Specifies how the form data is sent |
| `type` | Defines the input type |
| `id` | Gives an element a unique identifier |
| `for` | Connects a label to an input |
| `name` | Groups related inputs (especially radio buttons) |
| `placeholder` | Displays a hint inside an input |
| `required` | Makes an input field mandatory |
| `value` | Specifies the value of an input or option |
| `min` | Sets the minimum value |
| `max` | Sets the maximum value |

---

# Input Types Summary

| Type | Purpose |
|------|---------|
| `text` | Names and short text |
| `email` | Email addresses |
| `password` | Hidden text |
| `number` | Numeric values |
| `date` | Date selection |
| `tel` | Phone numbers |
| `color` | Color picker |
| `range` | Slider |
| `checkbox` | Multiple choices |
| `radio` | Single choice |

---

# Best Practices

- Always use `<label>` with every input.
- Match the `for` value with the input `id`.
- Use the correct input type for each field.
- Use `required` for mandatory fields.
- Group radio buttons with the same `name`.
- Use `fieldset` and `legend` to organize large forms.
- Use `placeholder` only as a hint, not as a replacement for labels.

---

# Project

**Project Name:** Registration-Form

### Skills Practiced

- Creating HTML forms
- Using different input types
- Form validation with HTML
- Grouping form elements
- Building dropdown menus
- Creating text areas
- Using submit and reset buttons
- Styling forms with CSS
- Flexbox centering
- Box shadows and rounded corners
- Hover and focus effects
- Building a responsive registration form