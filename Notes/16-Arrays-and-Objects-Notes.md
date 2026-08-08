# Day 18 - Arrays and Objects

## Arrays

An array is used to store multiple values in a single variable.

```javascript
let fruits = ["Apple", "Banana", "Orange"];
```

### Accessing Array Elements

Array indexes start from **0**.

```javascript
console.log(fruits[0]);
console.log(fruits[1]);
```

### Array Length

Use `.length` to get the number of elements.

```javascript
console.log(fruits.length);
```

### Adding Elements

- `push()` → Adds an element to the end of the array.
- `unshift()` → Adds an element to the beginning of the array.

```javascript
fruits.push("Grapes");
fruits.unshift("Mango");
```

### Removing Elements

- `pop()` → Removes the last element.
- `shift()` → Removes the first element.

```javascript
fruits.pop();
fruits.shift();
```

### Looping Through Arrays

Use a `for` loop to access every element.

```javascript
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
```

---

## Objects

Objects store data as **key-value pairs**.

```javascript
let student = {
    name: "Ceren",
    age: 21,
    department: "Computer Engineering"
};
```

### Accessing Properties

Use dot notation.

```javascript
console.log(student.name);
console.log(student.age);
```

### Adding Properties

```javascript
student.grade = "A";
```

### Changing Properties

```javascript
student.name = "Ceren Gunhan";
```

---

## Objects with Arrays

Objects can contain arrays as properties.

```javascript
let person = {
    name: "Ceren",
    hobbies: ["Reading", "Traveling", "Cooking"]
};

console.log(person.hobbies[0]);
```

---

## Project Notes

**Project Name:** JavaScript To-Do List

### What I Practiced

- Creating arrays
- Accessing array elements
- Using `push()`, `pop()`, `shift()`, and `unshift()`
- Using `.length`
- Looping through arrays with `for`
- Creating and modifying objects
- Working with objects that contain arrays
- Managing a simple to-do list using JavaScript arrays

### Key Takeaways

- Arrays are ideal for storing ordered collections of data.
- Objects are used to group related information with key-value pairs.
- `.length` is useful for counting array elements.
- `for` loops allow you to process every element in an array.
- `push()`, `pop()`, `shift()`, and `unshift()` are the most common array methods.
- Arrays and objects are fundamental data structures in JavaScript and are used in almost every application.