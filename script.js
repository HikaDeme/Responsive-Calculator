let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let currentInput = "";
let lastInput = "";
let operators = ["+", "-", "*", "/", "%"];

function safeEval(expr) {
    try {
        let result = Function('"use strict";return (' + expr + ')')();
        if (!isFinite(result)) return "Error"; // Handle division by zero
        return result;
    } catch {
        return "Error";
    }
}

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        let value = e.target.innerHTML;

        if (value === '=') {
            if (currentInput.trim() === "") return;
            let result = safeEval(currentInput);
            input.value = result;
            currentInput = result.toString();
        }
        else if (value === 'AC') {
            currentInput = "";
            input.value = "";
        }
        else if (value === 'DEL') {
            currentInput = currentInput.slice(0, -1);
            input.value = currentInput;
        }
        else {
            // Prevent multiple operators in a row
            if (operators.includes(value) && operators.includes(lastInput)) {
                currentInput = currentInput.slice(0, -1);
            }

            // Prevent multiple dots in the same number
            if (value === '.' && lastInput === '.') return;
            if (value === '.' && /\.\d*$/.test(currentInput)) return;

            currentInput += value;
            input.value = currentInput;
        }

        lastInput = value;
    });
});
