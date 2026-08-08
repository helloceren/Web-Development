function calculateBMI(weight, height) {
    console.log("Weight: " + weight + " kg");
    console.log("Height: " + height + " m");

    let bmi = weight / (height * height);
    console.log("BMI: " + bmi);

    if (bmi < 18.5) {
        console.log("Category: Underweight");
    }else if (bmi < 25) {
        console.log("Category: Normal");
    }else if(bmi < 30) {
        console.log("Category: Overweight");
    }else {
        console.log("Category: Obese");
    }
}
calculateBMI(70, 1.75);