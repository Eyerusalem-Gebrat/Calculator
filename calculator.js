const  calculation = document.getElementById("calculate");

function appendToDisplay(input) {
  calculation.value += input;
}

function clearDisplay() {
  calculation.value = "";
}

function deleteLast() {
  calculation.value = calculation.value.slice(0, -1);
}

function calculate() {
  try {
      let expression = calculation.value.replace(/%/g, "/100");
      calculation.value = eval(expression);
  }
  catch(error) {
    calculation.value = "Error"
  }
}

function percent() {
  if (calculation.value !== "") {
    calculation.value = parseFloat(calculation.value) / 100;
  }
}


