const submit = document.getElementById("submit");
const number = document.getElementById("input");
const result = document.getElementById("result");

const max_value = 100;
const min_value = 0;

let random = Math.floor(Math.random() * (max_value - min_value + 1)) + min_value;
let attempts = 0;
let gameOver = false;

submit.onclick = function () {
    if (gameOver) {
        return;
    }
    if (number.value === "") {
        result.textContent = "Please enter a number.";
        return;
    }
    let input = Number(number.value);
    if (input < min_value || input > max_value) {
        result.textContent = "Enter a number between 0 and 100.";
        return;
    }
    attempts++;
    if (input > random) {
        result.textContent = "📈 Too high! Try again.";
    }
    else if (input < random) {
        result.textContent = "📉 Too low! Try again.";
    }
    else {
        result.textContent =
        `🎉 Correct! The number was ${random}. You tried ${attempts} times.`;
        gameOver = true;
        submit.disabled = true;
        number.disabled = true;
    }
};
