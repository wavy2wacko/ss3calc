function appendValue(value) {
  let display = document.getElementById("result");
  display.value += value;
}

function clearResult() {
  document.getElementById("result").value = "";
}

function toggleSign() {
  let display = document.getElementById("result");
  if (display.value !== "") {
    if (display.value.startsWith("-")) {
      display.value = display.value.substring(1);
    } else {
      display.value = "-" + display.value;
    }
  }
}

function percent() {
  let display = document.getElementById("result");
  if (display.value !== "") {
    display.value = parseFloat(display.value) / 100;
  }
}

function calculate() {
  let display = document.getElementById("result");
  try {
    let expression = display.value
      .replace(/÷/g, "/")
      .replace(/×/g, "*")
      .replace(/−/g, "-");
    display.value = eval(expression);
  } catch {
    display.value = "Error";
  }
}
