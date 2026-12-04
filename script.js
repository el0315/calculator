ERROR_TEXT = "Nice try ;)";
MAX_NUM_LENGTH = 14;
MAX_DECIMALS = 6;

let expression = { num1: "", operator: "", num2: "" };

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

document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", handleButtonPress);
});

//Prevent multiple decimals and overflowing display
function getValue(buttonLabel) {
  if (
    `${expression.num1} ${expression.operator} ${expression.num2}`.length <
    MAX_NUM_LENGTH
  ) {
    if (buttonLabel !== ".") {
      return buttonLabel;
    } else if (buttonLabel === ".") {
      if (expression.num2 === "" && !String(expression.num1).includes(".")) {
        return buttonLabel;
      } else if (expression.operator !== "" && !expression.num2.includes(".")) {
        return buttonLabel;
      } else return "";
    }
  } else {
    return "";
  }
}

function handleButtonPress(event) {
  const button = event.target.closest("button");
  const buttonLabel = button.innerText;
  const value = getValue(buttonLabel);

  //Must enter num1 first
  if (expression.num1 === "") {
    if (!button.classList.contains("number-button")) {
    } else {
      updateOperation("num1", value);
      updateDisplay(value);
    }

    //Allow num1 to be appended or enter an operator
  } else if (expression.num1 !== ERROR_TEXT && expression.operator === "") {
    if (button.classList.contains("number-button")) {
      updateOperation("num1", (expression.num1 += value));
      updateDisplay();
    } else if (
      Number(expression.num1) &&
      button.classList.contains("operator-button") &&
      !button.classList.contains("equals-button")
    ) {
      updateOperation("operator", value);
      updateDisplay(value);
    }

    //Allow num2 to be entered only if operator present
  } else if (expression.operator !== "" && expression.num2 === "") {
    if (!button.classList.contains("number-button")) {
    } else {
      updateOperation("num2", value);
      updateDisplay(value);
    }

    //Allow num2 to be appended
  } else if (expression.num2 !== "") {
    if (button.classList.contains("number-button")) {
      updateOperation("num2", (expression.num2 += value));
      updateDisplay();
    }
  }

  //If second operator pressed after all but num2 present, update the operator
  if (expression.num1 && expression.operator && !expression.num2) {
    if (
      button.classList.contains("operator-button") &&
      !button.classList.contains("equals-button")
    ) {
      updateOperation("operator", value);
      updateDisplay();
    }
  }

  //If second operator pressed after full expression present, evaluate and update operation/display
  if (expression.num1 && expression.operator && expression.num2) {
    if (
      button.classList.contains("operator-button") &&
      !button.classList.contains("equals-button")
    ) {
      operate(operationFunctions[expression.operator]);
      updateOperation("operator", value);
      updateDisplay();
    }
  }
}

function updateOperation(key, value) {
  expression[key] = value;
}

//Update display based on expression or provided content
function updateDisplay(content) {
  if (expression.num1 !== ERROR_TEXT) {
    if (expression.num1 || expression.operator || expression.num2) {
      display.innerText = `${expression.num1} ${expression.operator} ${expression.num2}`;
    } else display.innerText = content;
  } else display.innerText = ERROR_TEXT;
  // console.table(expression);
}

//Clear expression and display on clear button press
const clearButton = document.querySelector(".clear-button");
clearButton.addEventListener("click", () => {
  expression.num1 = "";
  expression.operator = "";
  expression.num2 = "";
  updateDisplay(0);
});

const equalsButton = document.querySelector(".equals-button");
equalsButton.addEventListener("click", () =>
  operate(operationFunctions[expression.operator]),
);

//Evaluate expression given the retured operation function
function operate(operationFunction) {
  if (expression.operator === "÷" && Number(expression.num2) === 0) {
    expression.num1 = ERROR_TEXT;
    expression.operator = "";
    expression.num2 = "";
    updateDisplay();
  } else if (Number(expression.num1) && expression.operator && Number(expression.num2)) {
    const result = operationFunction(expression.num1, expression.num2);
    const roundedResult = Number(
      Math.round(result + "e" + MAX_DECIMALS) + "e-" + MAX_DECIMALS,
    );
    expression.num1 = `${roundedResult}`;
    expression.operator = "";
    expression.num2 = "";
    updateDisplay();
  }
}
