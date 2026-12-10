
 // 1. Select HTML elements

let passwordOutput = document.getElementById("passwordOutput");

let lengthRange = document.getElementById("lengthRange");
let lengthNumber = document.getElementById("lengthNumber");

let uppercase = document.getElementById("uppercase");
let lowercase = document.getElementById("lowercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");

let excludeSimilar = document.getElementById("excludeSimilar");
let excludeAmbiguous = document.getElementById("excludeAmbiguous");

let generateButton = document.getElementById("generateButton");
let resetButton = document.getElementById("resetButton");

let showButton = document.getElementById("showPassword");
let copyButton = document.getElementById("copyPassword");

let themeToggle = document.getElementById("themeToggle");

let strengthText = document.getElementById("strengthText");
let notification = document.getElementById("notification");


// 2. Show notification

function showMessage(message) {
    notification.innerText = message;
}


// 3. Random number function

function getRandomNumber(max) {

    let randomArray = new Uint32Array(1);

    window.crypto.getRandomValues(randomArray);

    return randomArray[0] % max;
}


// 4. Slider and number box

lengthRange.addEventListener("input", function() {
    lengthNumber.value = lengthRange.value;
});

lengthNumber.addEventListener("change", function() {

    let length = Number(lengthNumber.value);

    if (length < 4 || length > 64 || lengthNumber.value === "") {
        length = 16;
    }

    lengthNumber.value = length;
    lengthRange.value = length;

});


// 5. Generate password

generateButton.addEventListener("click", function() {

    let length = Number(lengthNumber.value);

    if (length < 4 || length > 64) {
        showMessage("Enter length between 4 and 64!");
        return;
    }

    let characters = "";
    let password = "";

    let upperLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lowerLetters = "abcdefghijklmnopqrstuvwxyz";
    let numberChars = "0123456789";
    let symbolChars = "!@#$%^&*()-_=+";

    // Exclude similar characters

    if (excludeSimilar.checked) {

        upperLetters = upperLetters.replace("O", "").replace("I", "");
        lowerLetters = lowerLetters.replace("l", "");
        numberChars = numberChars.replace("0", "").replace("1", "");

    }

    // Add selected character types

    if (uppercase.checked) {
        characters = characters + upperLetters;
    }

    if (lowercase.checked) {
        characters = characters + lowerLetters;
    }

    if (numbers.checked) {
        characters = characters + numberChars;
    }

    if (symbols.checked) {
        characters = characters + symbolChars;
    }

    // Check selection

    if (characters === "") {
        showMessage("Please select at least one option!");
        return;
    }

    // Check selected categories

    let selectedCount = 0;

    if (uppercase.checked) selectedCount++;
    if (lowercase.checked) selectedCount++;
    if (numbers.checked) selectedCount++;
    if (symbols.checked) selectedCount++;

    if (length < selectedCount) {
        showMessage("Length is too small for selected options!");
        return;
    }

    // Add one character from each selected category

    if (uppercase.checked) {
        password += upperLetters[getRandomNumber(upperLetters.length)];
    }

    if (lowercase.checked) {
        password += lowerLetters[getRandomNumber(lowerLetters.length)];
    }

    if (numbers.checked) {
        password += numberChars[getRandomNumber(numberChars.length)];
    }

    if (symbols.checked) {
        password += symbolChars[getRandomNumber(symbolChars.length)];
    }

    // Fill remaining characters

    while (password.length < length) {

        let randomPosition = getRandomNumber(characters.length);

        password += characters[randomPosition];

    }

    // Shuffle password

    let passwordArray = password.split("");

    for (let i = passwordArray.length - 1; i > 0; i--) {

        let j = getRandomNumber(i + 1);

        let temp = passwordArray[i];

        passwordArray[i] = passwordArray[j];

        passwordArray[j] = temp;

    }

    password = passwordArray.join("");

    // Display password

    passwordOutput.value = password;
    passwordOutput.type = "password";
    showButton.innerText = "Show";

    // Password strength

    if (length < 8) {
        strengthText.innerText = "Weak";
    }
    else if (length < 13) {
        strengthText.innerText = "Medium";
    }
    else {
        strengthText.innerText = "Strong";
    }

    showMessage("Password generated successfully!");

});


// 6. Show and hide password

showButton.addEventListener("click", function() {

    if (passwordOutput.type === "password") {

        passwordOutput.type = "text";
        showButton.innerText = "Hide";

    }
    else {

        passwordOutput.type = "password";
        showButton.innerText = "Show";

    }

});


// 7. Copy password

copyButton.addEventListener("click", function() {

    if (passwordOutput.value === "") {

        showMessage("Generate a password first!");

    }
    else {

        navigator.clipboard.writeText(passwordOutput.value)

        .then(function() {
            showMessage("Password copied successfully!");
        })

        .catch(function() {
            showMessage("Copy failed. Use Live Server or HTTPS.");
        });

    }

});


// 8. Reset button

resetButton.addEventListener("click", function() {

    passwordOutput.value = "";
    passwordOutput.type = "password";

    lengthRange.value = 16;
    lengthNumber.value = 16;

    uppercase.checked = true;
    lowercase.checked = true;
    numbers.checked = true;
    symbols.checked = true;

    excludeSimilar.checked = false;
    excludeAmbiguous.checked = false;

    strengthText.innerText = "Not generated";

    showButton.innerText = "Show";

    showMessage("Settings reset successfully!");

});

// Start website in dark mode
document.body.classList.add("dark-mode");

themeToggle.innerText = "☀️";

// 9. Theme toggle

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.innerText = "☀️";
    }
    else {
        themeToggle.innerText = "🌙";
    }

});