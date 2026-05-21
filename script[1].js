function calculate() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);

  document.getElementById("sum").innerHTML =
    "Sum = " + (num1 + num2);

  document.getElementById("sub").innerHTML =
    "Subtraction = " + (num1 - num2);

  document.getElementById("mul").innerHTML =
    "Multiplication = " + (num1 * num2);

  if (num2 !== 0) {
    document.getElementById("div").innerHTML =
      "Division = " + (num1 / num2);
  } else {
    document.getElementById("div").innerHTML =
      "Cannot divide by zero";
  }
}
