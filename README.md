# Web Calculator

A responsive web calculator developed with HTML, CSS and vanilla JavaScript, featuring arithmetic operations, keyboard support, light and dark themes, and automated tests.

The project originated as an academic mini-project and was subsequently refactored to improve code organization, maintainability, input handling and mathematical evaluation.

## Academic Context

- **Institution:** Instituto Politécnico de Portalegre – Escola Superior de Tecnologia e Gestão (ESTG)
- **Course:** CTeSP – Tecnologias e Programação de Sistemas de Informação (TPSI)
- **Curricular Unit:** Tecnologias da Internet
- **Project:** Academic Mini-Project

## Overview

Web Calculator provides a simple browser-based interface for performing arithmetic calculations.

The application supports mouse and keyboard interaction, decimal numbers, operator precedence and visual theme switching.

The calculation engine is implemented independently of the user interface and evaluates arithmetic expressions without using JavaScript's `eval()` function.

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Layout, styling and themes |
| JavaScript | Calculation engine and user interaction |
| Node.js | Automated testing |
| Node.js Test Runner | Unit test execution |

## Features

- Addition, subtraction, multiplication and division
- Decimal number support
- Standard operator precedence
- Keyboard input
- Clear and delete actions
- Light and dark themes
- Responsive layout
- Invalid expression handling
- Division by zero handling
- Automated unit tests

## Screenshots

### Dark Theme

![Web Calculator — Dark Theme](docs/images/calculator-dark.png)

### Light Theme

![Web Calculator — Light Theme](docs/images/calculator-light.png)

## Architecture

The application separates the interface, calculation engine and interaction logic.

```mermaid
flowchart TD
    U["User"] --> I["HTML Interface"]
    U --> K["Keyboard"]
    I --> S["Interaction Logic"]
    K --> S
    S --> C["Calculation Engine"]
    C --> S
    S --> D["Display"]
    CSS["CSS Themes"] --> I
```

### Component Responsibilities

| Component | Responsibility |
|---|---|
| `index.html` | Application structure and controls |
| `style.css` | Layout, themes and visual effects |
| `calculator.js` | Arithmetic expression parsing and evaluation |
| `script.js` | Input handling, display updates and theme switching |
| `icon.svg` | Application icon |
| `tests/calculator.test.js` | Calculation engine unit tests |

## Project Structure

```text
web-calculator/
├── docs/
│   └── images/
│       ├── calculator-dark.png
│       └── calculator-light.png
├── tests/
│   └── calculator.test.js
├── .gitignore
├── calculator.js
├── icon.svg
├── index.html
├── LICENSE
├── README.md
├── script.js
└── style.css
```

## Requirements

For regular usage

- A modern web browser

For automated testing

- Node.js 18 or newer

For the optional local HTTP server

- Python 3

## Quick Start

### 1. Clone the repository

Clone the repository and open a terminal in the project directory.

### 2. Open the application

Open `index.html` in a modern web browser.

No external dependencies or installation steps are required.

### 3. Run a local server

Alternatively, start a local HTTP server.

```bash
python3 -m http.server 8000
```

Open the following address.

http://localhost:8000

To stop the server, press `Ctrl + C`.

## Keyboard Controls

| Key | Action |
|---|---|
| `0–9` | Enter numbers |
| `.` | Enter a decimal point |
| `+` | Addition |
| `-` | Subtraction |
| `*` | Multiplication |
| `/` | Division |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete the last character |
| `Escape` or `Delete` | Clear the expression |

## Calculation Examples

| Expression | Result |
|---|---|
| `7+8` | `15` |
| `9-4` | `5` |
| `6*3` | `18` |
| `8/2` | `4` |
| `2+3*4` | `14` |
| `0.1+0.2` | `0.3` |
| `8/0` | `Error` |

## Automated Tests

Run all calculation engine tests from the project directory.

```bash
node --test tests/calculator.test.js
```

The test suite covers

- Basic arithmetic operations
- Operator precedence and associativity
- Decimal numbers and signed values
- Invalid expressions
- Division by zero
- Floating-point result formatting

## Implementation Details

The calculation engine uses a dedicated arithmetic parser.

Multiplication and division are evaluated before addition and subtraction. Operations of equal precedence are evaluated from left to right.

Results are formatted to 12 significant digits to reduce visible floating-point rounding artifacts.

The interface uses native browser APIs for event handling and CSS custom properties for theme switching.

## Accessibility

- Semantic HTML buttons
- Visible keyboard focus indicators
- Accessible labels for controls
- Live announcements for display updates
- Reduced motion support

## Security

The application evaluates arithmetic expressions using a dedicated parser.

No external JavaScript libraries or remote resources are required.

## Project Status

The core calculator functionality and automated calculation tests are implemented.

## Author

João Martins

Computer Engineering Student
