let age = 20;
if (age >= 18) {
    console.log("You are an adult.");
}

let grade = 85;
if (grade >= 90) {
    console.log("You got an A!");
} else if (grade >= 80) {
    console.log("You got a B!");
} else if (grade >= 70) {
    console.log("You got a C!");
} else {
    console.log("You need to improve.");
}

let day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Another day");
}

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

let j = 1;
do {
    console.log(j);
    j++;
} while (j <= 5);

for (let k = 1; k <= 10; k++) {
    if (k == 6){
        break;
    }
    console.log(k);
}

for (let m = 1; m <= 6; m++) {
    if (m == 3){
        continue;
    }
    console.log(m);
}

// Example

for (let n = 1; n <= 20; n++) {
    if (n % 2 == 0) {
        console.log(n + " is even");
    }

}

// Example

for (let p = 1; p <= 30; p++) {
    if (p % 3 == 0) {
        continue;
    }
    console.log(p + " is not divisible by 3");
}

