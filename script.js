"use strict";

const display = document.querySelector("#display");
const calculator = document.querySelector(".calculator");
const themeButton = document.querySelector('[data-action="theme"]');

let expression = "";
let completed = false;
let hasError = false;

function render() {
    display.textContent = hasError
        ? "Error"
        : expression || "0";
}

function clear() {
    expression = "";
    completed = false;
    hasError = false;

    render();
}

function append(value) {
    if (hasError || (completed && !"+-*/".includes(value))) {
        clear();
    }

    completed = false;

    if (expression.length >= 100) {
        return;
    }

    const currentNumber = expression.split(/[+*/-]/).pop();

    if (value === "." && currentNumber.includes(".")) {
        return;
    }

    if (value === "." && !currentNumber) {
        expression += "0.";
    } else {
        expression += value;
    }

    render();
}

function removeLast() {
    if (hasError) {
        clear();
        return;
    }

    completed = false;

    expression = expression.slice(0, -1);

    render();
}

function calculate() {
    if (!expression || hasError) {
        return;
    }

    try {
        const result = Calculator.calculate(expression);

        expression = Calculator.formatResult(result);

        completed = true;
    } catch (error) {
        hasError = true;
        completed = false;
    }

    render();
}

function toggleTheme() {
    const isLight = document.documentElement.dataset.theme !== "light";

    document.documentElement.dataset.theme = isLight
        ? "light"
        : "dark";

    themeButton.textContent = isLight
        ? "Dark mode"
        : "Light mode";

    themeButton.setAttribute("aria-pressed", String(isLight));
}

calculator.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    if (button.dataset.value !== undefined) {
        append(button.dataset.value);
        return;
    }

    switch (button.dataset.action) {
        case "clear":
            clear();
            break;

        case "delete":
            removeLast();
            break;

        case "calculate":
            calculate();
            break;

        case "theme":
            toggleTheme();
            break;
    }
});

document.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }

    // Preserve native keyboard activation for focused buttons.
    if (
        (event.key === "Enter" || event.key === " ") &&
        document.activeElement.matches("button:focus-visible")
    ) {
        return;
    }

    if (/^[0-9.+*/-]$/.test(event.key)) {
        event.preventDefault();

        append(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();

        calculate();
    } else if (event.key === "Backspace") {
        event.preventDefault();

        removeLast();
    } else if (event.key === "Escape" || event.key === "Delete") {
        event.preventDefault();

        clear();
    }
});