let list = [
    "Learn HTML",
    "Learn CSS",
    "Learn JavaScript"
];
console.log("To-Do List:");
console.log(list);


list.push("Build a Website");

console.log("After Adding:");
console.log(list);


list.pop();

console.log("After Removing:");
console.log(list);


list.unshift("Finish Project");

console.log("Priority Task Added:");
console.log(list);


list.shift();

console.log("After Completing First Task:")
console.log(list);


console.log("Current Tasks:");

for (let i = 0; i < list.length; i++) {
    console.log((i + 1) + ". " + list[i]);
}