const display = document.getElementById("display");
const error = document.getElementById("error");

function appendValue(value) {
    display.value += value;
    error.textContent = "";
}

function clearDisplay() {
    display.value = "";
    error.textContent = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;

        if (expression === "") {
            error.textContent = "Please enter a number";
            return;
        }

        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = result;
        error.textContent = "";

    } catch (err) {
        error.textContent = "Invalid Expression!";
    }
}