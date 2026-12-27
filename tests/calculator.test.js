"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const {
    calculate,
    formatResult
} = require("../calculator.js");

test("performs basic arithmetic", () => {
    assert.equal(calculate("7+8"), 15);
    assert.equal(calculate("9-4"), 5);
    assert.equal(calculate("6*3"), 18);
    assert.equal(calculate("8/2"), 4);
});

test("respects operator precedence and left associativity", () => {
    assert.equal(calculate("2+3*4"), 14);
    assert.equal(calculate("20/5/2"), 2);
    assert.equal(calculate("10-3-2"), 5);
});

test("supports decimals, signs and scientific notation", () => {
    assert.equal(calculate(".5*4"), 2);
    assert.equal(calculate("-3*2"), -6);
    assert.equal(calculate("4*-2"), -8);
    assert.equal(calculate("1e-7*10"), 1e-6);
});

test("rejects invalid expressions and division by zero", () => {
    const invalidExpressions = [
        "",
        "1.2.3",
        "2+",
        "2**3",
        "8/0",
        "0/0",
        "alert(1)",
        "1e999"
    ];

    for (const expression of invalidExpressions) {
        assert.throws(
            () => calculate(expression),
            undefined,
            expression
        );
    }
});

test("formats floating-point results for display", () => {
    assert.equal(
        formatResult(calculate("0.1+0.2")),
        "0.3"
    );

    assert.equal(
        formatResult(calculate("1/3")),
        "0.333333333333"
    );
});