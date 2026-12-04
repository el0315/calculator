let operation = { num1: "", num2: "", operator: "" };

const operations = {
  add: (num1, num2) => Number(num1) + Number(num2),
  subtract: (num1, num2) => Number(num1) - Number(num2),
  multiply: (num1, num2) => Number(num1) * Number(num2),
  divide: (num1, num2) => {
    if (Number(num2) === 0) {
      return "Nice try!";
    } else {
      return Number(num1) / Number(num2);
    }
  },
};

const display = document.querySelector(".input-display");
const buttons = document.querySelectorAll("button");
buttons.forEach((button) =>
  button.addEventListener("click", handleButtonPress),
);

function handleButtonPress(event) {
  const button = event.target.closest("button");
  const value = button.innerText;

  //Must enter num1 first
  if (operation.num1 === "") {
    if (!button.classList.contains("number-button")) {
    } else {
      updateOperation("num1", value);
      updateDisplay(value);
    }

    //Allow num1 to be appended or enter an operator
  } else if (operation.operator === "") {
    if (button.classList.contains("number-button")) {
      updateOperation("num1", (operation.num1 += value));
      updateDisplay();
    } else if (
      button.classList.contains("operator-button") &&
      !button.classList.contains("equals-button")
    ) {
      updateOperation("operator", value);
      updateDisplay(value);
    }

    //Allow num2 to be entered only if operator present
  } else if (operation.operator !== "" && operation.num2 === "") {
    if (!button.classList.contains("number-button")) {
    } else {
      updateOperation("num2", value);
      updateDisplay(value);
    }

    //Allow num2 to be appended
  } else if (operation.num2 !== "") {
    if (button.classList.contains("number-button")) {
      updateOperation("num2", (operation.num2 += value));
      updateDisplay();
    }
  }
}

function updateOperation(key, value) {
  operation[key] = value;
  console.table(operation);
}

function updateDisplay(content) {
  if (operation.num1 || operation.operator || operation.num2) {
    display.innerText = `${operation.num1} ${operation.operator} ${operation.num2}`;
  } else display.innerText = content;
}

const clearButton = document.querySelector(".clear-button");
clearButton.addEventListener("click", () => {
  operation.num1 = "";
  operation.operator = "";
  operation.num2 = "";
  updateDisplay(0);
});

const equalsButton = document.querySelector(".equals-button");
equalsButton.addEventListener("click", operate);
function operate() {
  if (operation.num1 && operation.operator && operation.num2) {
    console.log(operations.add(operation.num1, operation.num2));
  }
}
