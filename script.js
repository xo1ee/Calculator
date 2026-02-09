// calculator.js

const display = document.querySelector(".text-display"); // the top text display
const buttons = document.querySelectorAll(".item"); // all calculator buttons

let currentInput = "";
let operands = [];
let operators = [];
let lastVal = null;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    handleButtonClick(value);
  });
});

function handleButtonClick(value) {
  if (!isNaN(value)) {
    currentInput += value;
    lastVal = value;
    updateDisplay(currentInput);
  } else if (value === "C") {
    currentInput = "";
    firstOperand = null;
    operators = null;
    lastVal = null;
    updateDisplay("0");
  } else if (["+", "-", "*", "/"].includes(value)) {
    if (isNaN(lastVal) || lastVal == null) {
      console.log("Operator must work on a number");
    } else {
      // operator button
      currentInput += value;
      updateDisplay(currentInput);
      lastVal = value;
    }
  } else if (value === "=") {
    let newVal = updateDisplay(processEquation(currentInput));
    currentInput = "";
  }
}

function updateDisplay(text) {
  display.textContent = text;
}

function processEquation(equation) {
  const numbers = equation.split(/[\+\-\*\/]/).map(Number); // [10, 26, 33, 56, 34, 23]
  const operators = equation.match(/[\+\-\*\/]/g);

  // Multiplication and Division (left-to-right)
  for (let i = 0; i < operators.length; ) {
    if (operators[i] === "*" || operators[i] === "/") {
      numbers[i] =
        operators[i] === "*"
          ? numbers[i] * numbers[i + 1]
          : numbers[i] / numbers[i + 1];
      numbers.splice(i + 1, 1); // remove used number
      operators.splice(i, 1); // remove used operator
    } else {
      i++;
    }
  }

  // Addition and Subtraction (left-to-right)
  let result = numbers[0];
  for (let i = 0; i < operators.length; i++) {
    if (operators[i] === "+") result += numbers[i + 1];
    else if (operators[i] === "-") result -= numbers[i + 1];
  }

  return result;
}
