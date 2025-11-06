const display = document.getElementById("display");
const numbers = document.querySelectorAll("[data-num]");
const operators = document.querySelectorAll("[data-op]");
const equals = document.getElementById("equals");
const clear = document.getElementById("clear");
const del = document.getElementById("delete");

let currentNumber = "";
let previousNumber = "";
let operator = "";
let result = 0;
let resultShown;
display.textContent = "0";

numbers.forEach((num) => {
  num.addEventListener("click", () => {
    if (resultShown) {
      display.textContent = "";
      currentNumber = "";
      resultShown = false;
    }

    const value = num.dataset.num;

    if (value === "." && currentNumber.includes(".")) return;

    if (display.textContent === "0" && value === ".") {
      currentNumber = "0.";
      display.textContent = "0.";
    } else if (display.textContent === "0") {
      currentNumber = value;
      display.textContent = value;
    } else {
      currentNumber += value;
      display.textContent += value;
    }
  });
});

operators.forEach((op) => {
  op.addEventListener("click", () => {
    if (currentNumber === "") return;

    if (previousNumber !== "") {
      const prev = parseFloat(previousNumber);
      const curr = parseFloat(currentNumber);

      if (operator === "+") result = prev + curr;
      else if (operator === "-") result = prev - curr;
      else if (operator === "×") result = prev * curr;
      else if (operator === "÷") result = prev / curr;
      else if (operator === "%") result = prev % curr;

      previousNumber = result.toString();
      display.textContent = `${result}${op.dataset.op}`;
      currentNumber = "";
      operator = op.dataset.op;
    } else {
      operator = op.dataset.op;
      previousNumber = currentNumber;
      currentNumber = "";
      display.textContent = previousNumber + operator;
    }
  });
});

equals.addEventListener("click", () => {
  if (previousNumber === "" || currentNumber === "") return;

  const prev = parseFloat(previousNumber);
  const curr = parseFloat(currentNumber);

  if (operator === "+") result = prev + curr;
  else if (operator === "-") result = prev - curr;
  else if (operator === "×") result = prev * curr;
  else if (operator === "÷") result = prev / curr;
  else if (operator === "%") result = prev % curr;

  display.textContent = result;
  currentNumber = result.toString();
  previousNumber = "";
  operator = "";
  resultShown = true;
});

clear.addEventListener("click", () => {
  currentNumber = "";
  previousNumber = "";
  operator = "";
  result = 0;
  display.textContent = 0;
});

del.addEventListener("click", () => {
  if (currentNumber !== "") {
    currentNumber = currentNumber.slice(0, -1);
    display.textContent = previousNumber + operator + currentNumber;
  }
  if (display.textContent === "") {
    display.textContent = "0";
  }
});
