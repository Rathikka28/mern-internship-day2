
const result = document.getElementById("result");
const previous = document.getElementById("previous");

let expression = "";
let justCalculated = false;

function updateDisplay() {
    result.value = expression || "0";
}

function calculate() {
    if (!expression) return;

    try {
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        const answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid");
        }

        previous.textContent = expression + " =";
        expression = String(Number(answer.toPrecision(12)));
        justCalculated = true;
        updateDisplay();

    } catch {
        result.value = "Error";
        expression = "";
        justCalculated = false;
    }
}

document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            expression = "";
            previous.textContent = "";
            justCalculated = false;
            updateDisplay();
            return;
        }

        if (action === "delete") {
            expression = expression.slice(0, -1);
            justCalculated = false;
            updateDisplay();
            return;
        }

        if (action === "calculate") {
            calculate();
            return;
        }

        if (action === "percent") {
            const match = expression.match(/(\d*\.?\d+)$/);

            if (match) {
                expression = expression.slice(0, -match[0].length)
                    + String(Number(match[0]) / 100);
            }

            justCalculated = false;
            updateDisplay();
            return;
        }

        if (action === "sign") {
            const match = expression.match(/(\d*\.?\d+)$/);

            if (match) {
                const number = match[0];
                const start = expression.length - number.length;

                expression = expression.slice(0, start)
                    + String(-Number(number));
            }

            justCalculated = false;
            updateDisplay();
            return;
        }

        if (value !== undefined) {

            if (justCalculated) {
                if (/[0-9.]/.test(value)) {
                    expression = "";
                }
                justCalculated = false;
            }

            if (value === ".") {
                const currentNumber = expression.split(/[+\-*/]/).pop();

                if (currentNumber.includes(".")) return;
            }

            expression += value;
            updateDisplay();
        }
    });
});
