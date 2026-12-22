// Separate arithmetic functions for each operation
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  // Conditional check to prevent division by zero
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

const inputA = document.getElementById("a");
const inputB = document.getElementById("b");
const resultEl = document.getElementById("result");
const expressionEl = document.getElementById("expression");
const historyList = document.getElementById("history");

function calculate(operation, symbol) {
  const rawA = inputA.value.trim();
  const rawB = inputB.value.trim();

  if (rawA === "" || rawB === "") {
    expressionEl.textContent = "Validation";
    resultEl.textContent = "Enter both numbers";
    return;
  }

  const numA = Number(rawA);
  const numB = Number(rawB);
  const answer = operation(numA, numB);
  const formatted = typeof answer === "number" ? Number(answer.toFixed(6)) : answer;

  expressionEl.textContent = `${numA} ${symbol} ${numB} =`;
  resultEl.textContent = formatted;

  const placeholder = historyList.querySelector(".empty");
  if (placeholder) placeholder.remove();

  const item = document.createElement("li");
  item.textContent = `${numA} ${symbol} ${numB} = ${formatted}`;
  historyList.prepend(item);
}

// Event listeners attached via addEventListener()
document.getElementById("add").addEventListener("click", () => calculate(add, "+"));
document.getElementById("sub").addEventListener("click", () => calculate(subtract, "−"));
document.getElementById("mul").addEventListener("click", () => calculate(multiply, "×"));
document.getElementById("div").addEventListener("click", () => calculate(divide, "÷"));

document.getElementById("clear").addEventListener("click", () => {
  inputA.value = "";
  inputB.value = "";
  expressionEl.textContent = "Ready to calculate";
  resultEl.textContent = "0";
  historyList.innerHTML = '<li class="empty">No calculations yet.</li>';
});
