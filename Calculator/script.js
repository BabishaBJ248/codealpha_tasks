const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let previousInput = "";
let operator = null;
let justCalculated = false;
let lastExpression = "";

function updateDisplay() {
  currentDisplay.textContent = currentInput === "" ? previousInput : currentInput;

  if (operator) {
    previousDisplay.textContent = previousInput + " " + operator;
  } else if (justCalculated) {
    previousDisplay.textContent = lastExpression;
  } else {
    previousDisplay.textContent = "";
  }
}

function appendNumber(number) {
  if (justCalculated) { 
    currentInput = "0"; 
    justCalculated = false; 
  } 

  if (number === "." && currentInput.includes(".")) return;

  if (currentInput === "0" && number !== ".") {
    currentInput = number;
  } else {
    currentInput = currentInput + number;
  }
}

function chooseOperator(selectedOperator) {
  justCalculated = false; // NEW

  
  if (currentInput === "") {
    operator = selectedOperator;
    return;
  }

  if (operator !== null) {
    calculate();
    if (currentInput === "Error") return;
  }

  operator = selectedOperator;
  previousInput = currentInput;
  currentInput = "";
}

function calculate() {
  if (operator === null || currentInput === "") return;

  const a = parseFloat(previousInput);
  const b = parseFloat(currentInput);
  let result;

  switch (operator) {
    case "+":
      result = a + b;
      break;
    case "−":
      result = a - b;
      break;
    case "×":
      result = a * b;
      break;
    case "÷":
      if (b === 0) {
        currentInput = "Error";
        previousInput = "";
        operator = null;
         lastExpression = "";
        return;
      }
      result = a / b;
      break;
  }
  lastExpression = previousInput + " " + operator + " " + currentInput + " =";
  currentInput = String(parseFloat(result.toFixed(10)));
  previousInput = "";
  operator = null;
}

function clearAll() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  justCalculated = false; 
}

function deleteLast() {
  if (currentInput === "Error") {
    clearAll();
    return;
  }

  currentInput = currentInput.slice(0, -1);

  if (currentInput === "") {
    currentInput = "0";
  }
}

buttons.addEventListener("click", function (event) {
  const button = event.target;

  if (button.dataset.number !== undefined) {
    if (currentInput === "Error") clearAll();
    appendNumber(button.dataset.number);
  } else if (button.dataset.operator !== undefined) {
    if (currentInput === "Error") return;
    chooseOperator(button.dataset.operator);
  } else if (button.dataset.action === "equals") {
      if (operator !== null && currentInput !== "") {
    calculate();
    justCalculated = true;
      }
  } else if (button.dataset.action === "clear") {
    clearAll();
  } else if (button.dataset.action === "delete") {
    deleteLast();
  }

  updateDisplay();
});

const operatorKeys = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if ("0123456789.".includes(key)) {
    if (currentInput === "Error") clearAll();
    appendNumber(key);
  } else if (operatorKeys[key] !== undefined) {
    event.preventDefault();
    if (currentInput === "Error") return;
    chooseOperator(operatorKeys[key]);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    if (operator !== null && currentInput !== "") {
    calculate();
    justCalculated = true; 
    }
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearAll();
  } else {
    return;
  }

  updateDisplay();
});