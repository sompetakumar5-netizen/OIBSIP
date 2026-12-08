
const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");
const error = document.getElementById("error");

convertBtn.addEventListener("click", function () {

    const temperature = parseFloat(temperatureInput.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    error.textContent = "";
    result.textContent = "Your result will appear here";

    // Input validation
    if (temperatureInput.value.trim() === "" || !Number.isFinite(temperature)) {
        error.textContent = "Please enter a valid temperature!";
        return;
    }

    // Convert input to Celsius
    let celsius;

    if (from === "Celsius") {
        celsius = temperature;
    } 
    else if (from === "Fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    } 
    else if (from === "Kelvin") {
        celsius = temperature - 273.15;
    }

    // Absolute zero validation
    if (celsius < -273.15) {
        error.textContent = "Temperature cannot be below absolute zero!";
        return;
    }

    // Convert Celsius to selected unit
    let convertedTemperature;

    if (to === "Celsius") {
        convertedTemperature = celsius;
    } 
    else if (to === "Fahrenheit") {
        convertedTemperature = (celsius * 9 / 5) + 32;
    } 
    else if (to === "Kelvin") {
        convertedTemperature = celsius + 273.15;
    }

    // Display result
    result.textContent = convertedTemperature.toFixed(2) + " " + to;

});
