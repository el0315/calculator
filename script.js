let operation = { num1: "", num2: "", operator: "" };

const operations = {
  add: (num1, num2) => num1 + num2,
  subtract: (num1, num2) => num1 - num2,
  multiply: (num1, num2) => num1 * num2,
  divide: (num1, num2) => {
    if (num2 === 0) {
      return "Nice try!";
    } else {
      return num1 / num2;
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
  //For empty operation, must enter num1 first
  if (operation.num1 === "") {
    if (!button.classList.contains("number-button")) {
      console.log("enter number");
    } else {
      updateOperation("num1", value);
      updateDisplay(value);
    }
    //Allow num1 to be appended or entering an operator
  } else if (operation.operator === "") {
    if (button.classList.contains("number-button")) {
      updateOperation("num1", (operation.num1 += value));
      updateDisplay()
    }
  }
}

function updateOperation(key, value) {
  operation[key] = value;
  console.table(operation);
}

function updateDisplay(content) {
  display.innerText = `${operation.num1} ${operation.operator} ${operation.num2}`;
}
