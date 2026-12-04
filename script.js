ERROR_TEXT = "Nice try ;)";

let operation = { num1: "", num2: "", operator: "" };

const operationFunctions = {
  "+": (num1, num2) => Number(num1) + Number(num2),
  "-": (num1, num2) => Number(num1) - Number(num2),
  "×": (num1, num2) => Number(num1) * Number(num2),
  "÷": (num1, num2) => {
    if (Number(num2) === 0) {
      return ERROR_TEXT;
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
  } else if (operation.num1 !== ERROR_TEXT && operation.operator === "") {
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

    //If second operator pressed after full operation present, evaluate and update operation/display
  }
  if (operation.num1 && operation.operator && operation.num2) {
    if (
      button.classList.contains("operator-button") &&
      !button.classList.contains("equals-button")
    ) {
      operate(operationFunctions[operation.operator]);
      updateOperation("operator", value);
      updateDisplay(value)
    }
  }
}

function updateOperation(key, value) {
  operation[key] = value;
}

//Update display based on operation or provided content
function updateDisplay(content) {
  if (operation.num1 || operation.operator || operation.num2) {
    display.innerText = `${operation.num1} ${operation.operator} ${operation.num2}`;
  } else display.innerText = content;
}


//Clear operation and display on clear button press
const clearButton = document.querySelector(".clear-button");
clearButton.addEventListener("click", () => {
  operation.num1 = "";
  operation.operator = "";
  operation.num2 = "";
  updateDisplay(0);
});

const equalsButton = document.querySelector(".equals-button");
equalsButton.addEventListener("click", () =>
  operate(operationFunctions[operation.operator]),
);

//Evaluate operation given the retured operation function
function operate(operationFunction) {
  if (operation.num1 && operation.operator && operation.num2) {
    const result = operationFunction(operation.num1, operation.num2);
    operation.num1 = result;
    operation.operator = "";
    operation.num2 = "";
    updateDisplay();
  }
}
