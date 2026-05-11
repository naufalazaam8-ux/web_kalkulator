const question = document.getElementById("question");
const result = document.getElementById("result");

let expression = "";

/* Format angka ribuan */
function formatNumber(num) {

  if (num === "Error") return num;

  let parts = num.toString().split(".");

  parts[0] = Number(parts[0]).toLocaleString("id-ID");

  return parts.join(",");
}

/* Hapus format agar bisa dihitung */
function cleanExpression(exp) {

  return exp
    .replace(/\./g, "")
    .replace(/,/g, ".")
    .replace(/÷/g, "/")
    .replace(/×/g, "*")
    .replace(/%/g, "/100");
}

function appendValue(value) {

  if (expression === "0") {
    expression = value;
  } else {
    expression += value;
  }

  question.innerText = expression;
}

function calculate() {

  try {

    let calc = cleanExpression(expression);

    let answer = eval(calc);

    result.innerText = "= " + formatNumber(answer);

    expression = answer.toString();

  } catch {

    result.innerText = "Error";

  }

}

function clearDisplay() {

  expression = "";

  question.innerText = "0";
  result.innerText = "0";

}

function deleteLast() {

  expression = expression.slice(0, -1);

  if (expression === "") {

    question.innerText = "0";

  } else {

    question.innerText = expression;

  }

}

function squareRoot() {

  try {

    let answer = Math.sqrt(eval(cleanExpression(expression)));

    result.innerText = "= " + formatNumber(answer);

    expression = answer.toString();

  } catch {

    result.innerText = "Error";

  }

}

function square() {

  try {

    let answer = Math.pow(eval(cleanExpression(expression)), 2);

    result.innerText = "= " + formatNumber(answer);

    expression = answer.toString();

  } catch {

    result.innerText = "Error";

  }

}

function power() {

  appendValue("**");

}

function sin() {

  try {

    let answer = Math.sin(eval(cleanExpression(expression)) * Math.PI / 180);

    result.innerText = "= " + formatNumber(answer.toFixed(6));

    expression = answer.toString();

  } catch {

    result.innerText = "Error";

  }

}

function cos() {

  try {

    let answer = Math.cos(eval(cleanExpression(expression)) * Math.PI / 180);

    result.innerText = "= " + formatNumber(answer.toFixed(6));

    expression = answer.toString();

  } catch {

    result.innerText = "Error";

  }

}

function tan() {

  try {

    let answer = Math.tan(eval(cleanExpression(expression)) * Math.PI / 180);

    result.innerText = "= " + formatNumber(answer.toFixed(6));

    expression = answer.toString();

  } catch {

    result.innerText = "Error";

  }

}