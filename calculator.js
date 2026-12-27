(function (root, factory) {
    const calculator = factory();

    if (typeof module === "object" && module.exports) {
        module.exports = calculator;
    } else {
        root.Calculator = calculator;
    }
})(globalThis, function () {
    "use strict";

    function calculate(expression) {
        if (typeof expression !== "string" || !expression.trim()) {
            throw new Error("Empty expression");
        }

        let position = 0;

        function skipSpaces() {
            while (
                /\s/.test(expression[position] || "") &&
                position < expression.length
            ) {
                position++;
            }
        }

        function number() {
            skipSpaces();

            const match = expression.slice(position).match(
                /^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i
            );

            if (!match) {
                throw new Error("Invalid expression");
            }

            position += match[0].length;

            return Number(match[0]);
        }

        function signedNumber() {
            skipSpaces();

            const sign = expression[position];

            if (sign === "+" || sign === "-") {
                position++;

                const value = number();

                return sign === "-" ? -value : value;
            }

            return number();
        }

        function product() {
            let value = signedNumber();

            while (true) {
                skipSpaces();

                const operator = expression[position];

                if (operator !== "*" && operator !== "/") {
                    break;
                }

                position++;

                const right = signedNumber();

                if (operator === "/" && right === 0) {
                    throw new Error("Division by zero");
                }

                value = operator === "*"
                    ? value * right
                    : value / right;
            }

            return value;
        }

        function sum() {
            let value = product();

            while (true) {
                skipSpaces();

                const operator = expression[position];

                if (operator !== "+" && operator !== "-") {
                    break;
                }

                position++;

                const right = product();

                value = operator === "+"
                    ? value + right
                    : value - right;
            }

            return value;
        }

        const result = sum();

        skipSpaces();

        if (
            position !== expression.length ||
            !Number.isFinite(result)
        ) {
            throw new Error("Invalid result");
        }

        return result;
    }

    function formatResult(value) {
        return String(Number(value.toPrecision(12)));
    }

    return {
        calculate,
        formatResult
    };
});