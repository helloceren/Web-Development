//Arrays

let fruits = ["Apple", "Banana", "Orange"];
console.log(fruits); // Output: ["Apple", "Banana", "Orange"]

//Accessing array elements

console.log(fruits[0]); // Output: "Apple"
console.log(fruits[1]); // Output: "Banana"
console.log(fruits[2]); // Output: "Orange"

//length of an array

console.log(fruits.length); // Output: 3

//Adding elements to an array

fruits.unshift("Mango");// Adding "Mango" at the beginning of the array
fruits.push("Grapes");// Adding "Grapes" at the end of the array

console.log(fruits); // Output: ["Mango", "Apple", "Banana", "Orange", "Grapes"]

//Removing elements from an array
fruits.shift(); // Removing the first element ("Mango") from the array
fruits.pop();// Removing the last element ("Grapes") from the array

console.log(fruits); // Output: ["Apple", "Banana", "Orange"]

//Looping through arrays

let colors = ["Red", "Green", "Blue"];
for (let i = 0; i < colors.length; i++) {
    console.log(colors[i]); // Output: "Red", "Green", "Blue"
}

//Objects

let student = {
    name : "Ceren",
    age : 21,
    department : "Computer Engineering"
};
console.log(student); // Output: {name: "Ceren", age: 21, department: "Computer Engineering"}

//Accessing object properties

console.log(student.name); // Output: "Ceren"
console.log(student.age); // Output: 21
console.log(student.department); // Output: "Computer Engineering"

//Adding properties to an object

student.grade = "A"; // Adding a new property "grade" to the object
console.log(student); // Output: {name: "Ceren", age: 21, department: "Computer Engineering", grade: "A"}
     

//changing properties of an object

student.name = "Ceren Gunhan"; // Changing the value of the property "name"
console.log(student); // Output: {name: "Ceren Gunhan", age: 21, department: "Computer Engineering", grade: "A"} 

//Object with Array

let person = {
    name: "Ceren",
    hobbies: ["Reading", "Traveling", "Cooking"]
};
console.log(person.hobbies[0]);
console.log(person.hobbies[2]);// Output: "Reading", "Cooking"
