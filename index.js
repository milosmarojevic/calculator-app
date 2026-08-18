import "core-js/stable";
import "regenerator-runtime/runtime";

let equation = "";
let solution;
let braces = 0;

const resultsContainer = document.querySelector(".results");
const finalEquation = document.querySelector(".equation");
const finalResult = document.querySelector(".result");
const buttonsArea = document.querySelector(".buttons-area");

const calc = function (e) {
  if (e.target.classList.contains("buttons-area")) {
    return;
  }

  finalEquation.classList.remove("hidden");

  if (e.target.classList.contains("numeric-button")) {
    if (equation.slice(-1) === ")") {
      return;
    }
    equation += e.target.dataset.value;
    finalEquation.textContent = equation;
    if (braces === 0) {
      solution = eval(equation);
      finalResult.textContent = solution;
    }
  }
  if (
    e.target.classList.contains("button-operation") ||
    e.target.dataset.action === "%" ||
    e.target.dataset.action === "."
  ) {
    if (
      equation === "" ||
      equation.slice(-1) === "+" ||
      equation.slice(-1) === "-" ||
      equation.slice(-1) === "*" ||
      equation.slice(-1) === "/" ||
      equation.slice(-1) === "(" ||
      equation.slice(-1) === "%" ||
      equation.slice(-1) === "."
    ) {
      return;
    }
    equation += `${e.target.dataset.action}`;
    finalEquation.textContent = equation;
  }

  if (e.target.classList.contains("controller-button")) {
    if (e.target.dataset.action === "AC") {
      equation = "";
      solution = "";
      braces = 0;
      finalEquation.textContent = "";
      finalResult.textContent = "";
      finalEquation.classList.add("hidden");
      finalResult.classList.add("hidden");
      resultsContainer.classList.add("collapsed");
    }
    if (e.target.dataset.action === "( )") {
      if (braces === 0) {
        if (equation.slice(-1) === ")") {
          return;
        }
        equation += "(";
        braces = 1;
        finalEquation.textContent = equation;
      } else {
        if (
          equation.slice(-1) === "(" ||
          equation.slice(-1) === "+" ||
          equation.slice(-1) === "-" ||
          equation.slice(-1) === "*" ||
          equation.slice(-1) === "%" ||
          equation.slice(-1) === "." ||
          equation.slice(-1) === "/"
        ) {
          return;
        }
        equation += ")";
        braces = 0;
        finalEquation.textContent = equation;
        solution = eval(equation);
        finalResult.textContent = solution;
      }
    }

    if (e.target.dataset.action === "<") {
      if (equation.slice(-1) === "(") {
        braces = 0;
      }
      if (equation.slice(-1) === ")") {
        braces = 1;
      }
      equation = equation.slice(0, -1);
      finalEquation.textContent = equation;
    }
  }

  if (e.target.classList.contains("button-solution")) {
    resultsContainer.classList.remove("collapsed");
    finalResult.classList.remove("hidden");
    solution = eval(equation);
    finalResult.textContent = solution;
  }
};

buttonsArea.addEventListener("click", calc);
