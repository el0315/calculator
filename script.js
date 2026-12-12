let expression = {
  num1: "0",
  operator: "",
  num2: "",
};
let canUpdateNow = { num1: true, operator: true, num2: false };

const ERROR_TEXT = "Nice try ;)";
const MAX_NUM_LENGTH = 14;
const MAX_DECIMALS = 6;
const NUMBERS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const keysToOperators = {
  "/": "÷",
  "*": "×",
  "-": "-",
  "+": "+",
};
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
const numberButtons = document.querySelectorAll(".number-button");
const operatorButtons = document.querySelectorAll(".operator-button");
const decimalButton = document.querySelector(".decimal-button");
const decimalValue = decimalButton.innerText;
const clearButton = document.querySelector(".clear-button");
const backspaceButton = document.querySelector(".backspace-button");
const equalsButton = document.querySelector(".equals-button");

function getExpressionString() {
  return `${expression.num1} ${expression.operator} ${expression.num2}`;
}

function updateDisplay(content) {
  display.innerText = content;
  // console.table(canUpdateNow);
}

function getCanUpdateNow() {
  if (expression.num1 && expression.operator && expression.num2) {
    canUpdateNow.num2 = true;
    canUpdateNow.operator = false;
    canUpdateNow.num1 = false;
  } else if (expression.num1 && expression.operator && !expression.num2) {
    canUpdateNow.num2 = true;
    canUpdateNow.operator = true;
    canUpdateNow.num1 = false;
  } else if (expression.num1 && !expression.operator && !expression.num2) {
    canUpdateNow.num2 = false;
    canUpdateNow.operator = true;
    canUpdateNow.num1 = true;
  }
}

function handleNumericInput(event) {
  let value;
  if (event.type === "click") {
    const numberButton = event.target.closest(".number-button");
    const numberButtonLabel = numberButton.innerText;
    value = getNumberValue(numberButtonLabel);
  } else if (event.type === "keydown") {
    value = getNumberValue(event.key);
  }

  if (canUpdateNow.num1) {
    expression.num1 = value;
    canUpdateNow.operator = true;
  } else if (canUpdateNow.num2) {
    expression.num2 = value;
    canUpdateNow.num1 = false;
    canUpdateNow.operator = false;
  } else if (canUpdateNow.operator) {
    expression.operator = decimalValue;
    canUpdateNow.num2 = true;
  }
  updateDisplay(getExpressionString());
}

function handleOperatorInput(event) {
  let operatorValue;

  if (event.type === "click") {
    const operatorButton = event.target.closest(".operator-button");
    operatorValue = operatorButton.innerText;
  } else if (event.type === "keydown") {
    operatorValue = keysToOperators[event.key];
  }

  if (canUpdateNow.operator) {
    expression.operator = operatorValue;
    canUpdateNow.num1 = false;
    canUpdateNow.num2 = true;
  }

  if (expression.num2) {
    // expression.operator = operatorButtonValue;
    evaluateExpression(operatorValue);
    if (expression.num1 !== ERROR_TEXT) {
      canUpdateNow.num1 = false;
      canUpdateNow.num2 = true;
    } else {
      canUpdateNow.num1 = true;
      canUpdateNow.operator = false;
      canUpdateNow.num2 = false;
    }
  }

  updateDisplay(getExpressionString());
}

function getNumberValue(num) {
  if (Number.isFinite(Number(num))) {
    //If the number is 0, overwrite it; otherwise, append to it
    if (
      expression.num1 === "0" ||
      expression.num1 === ERROR_TEXT ||
      expression.num2 === "0"
    ) {
      return num;
    } else if (expression.operator === "") {
      return (expression.num1 += num);
    } else {
      return (expression.num2 += num);
    }
  }
}

function evaluateExpression(source) {
  if (expression.operator === "÷" && expression.num2 === "0") {
    result = ERROR_TEXT;
    expression.num1 = result;
    expression.num2 = "";
    expression.operator = "";
    canUpdateNow = { num1: true, operator: false, num2: false };
    updateDisplay(getExpressionString());
  } else if (expression.num1 && expression.operator && expression.num2) {
    result = operationFunctions[expression.operator](
      expression.num1,
      expression.num2,
    );
    //Round to max decimals, drop trailing zeroes, then convert back to string
    result = String(Number(result.toFixed(MAX_DECIMALS)));
    expression.num1 = result;
    expression.num2 = "";
    if (source === "equalsButton") {
      expression.operator = "";
    } else {
      expression.operator = source;
    }
    canUpdateNow = { num1: true, operator: true, num2: false };
    updateDisplay(getExpressionString());
  }
}

function canAddDecimal(num) {
  if (String(num).includes(".") || expression.num1 === ERROR_TEXT) {
    return false;
  } else return true;
}

function addDecimal() {
  if (canUpdateNow.num1 && canAddDecimal(expression.num1)) {
    expression.num1 = expression.num1 += decimalValue;
  } else if (canUpdateNow.num2 && canAddDecimal(expression.num2)) {
    expression.num2 = expression.num2 += decimalValue;
  } else {
  }
  updateDisplay(getExpressionString());
}

function backspace() {
  if (expression.num1 && expression.operator && expression.num2) {
    expression.num2 = expression.num2.slice(0, expression.num2.length - 1);
  } else if (expression.num1 && expression.operator) {
    expression.operator = "";
  } else if (expression.num1) {
    expression.num1 = expression.num1.slice(0, expression.num1.length - 1);
  }
  if (
    expression.num1 === "" ||
    expression.num1 === "-" ||
    expression.num1 === ERROR_TEXT.slice(0, ERROR_TEXT.length - 1)
  ) {
    expression.num1 = "0";
  }
  updateDisplay(getExpressionString());
  getCanUpdateNow();
}

numberButtons.forEach((btn) =>
  btn.addEventListener("click", handleNumericInput),
);
operatorButtons.forEach((btn) =>
  btn.addEventListener("click", handleOperatorInput),
);
decimalButton.addEventListener("click", addDecimal);
clearButton.addEventListener("click", () => {
  expression.num1 = "0";
  expression.operator = "";
  expression.num2 = "";
  updateDisplay(getExpressionString());
  getCanUpdateNow();
});
backspaceButton.addEventListener("click", backspace);
equalsButton.addEventListener("click", () =>
  evaluateExpression("equalsButton"),
);
document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (NUMBERS.includes(key)) {
    handleNumericInput(event);
  } else if (key in keysToOperators) {
    handleOperatorInput(event);
  } else if (key === ".") {
    addDecimal();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Enter" || key === "=") {
    evaluateExpression("equalsButton")
  }
});


updateDisplay(getExpressionString());
