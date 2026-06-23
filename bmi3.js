function calculateBMI() {
    let weight = parseFloat(prompt("Enter your weight in kg:"));
    let heightCm = parseFloat(prompt("Enter your height in cm:"));

    let height = heightCm / 100;

    let bmi = weight / (height ** 2);

    document.getElementById("result").innerHTML =
        `Your BMI is: ${bmi.toFixed(3)}`;
}