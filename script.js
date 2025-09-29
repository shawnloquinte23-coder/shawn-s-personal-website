const result = document.getElementById("result");

function appendNumber(num) {
  result.value += num;
}

function appendOperator(op) {
  result.value += " " + op + " ";
}

function appendDot() {
  if (!result.value.endsWith(".")) {
    result.value += ".";
  }
}

function clearResult() {
  result.value = "";
}

function calculate() {
  try {
    result.value = eval(result.value);
  } catch {
    result.value = "Error";
  }
}

// Extra functions
function backspace() {
  result.value = result.value.slice(0, -1);
}

function square() {
  try {
    result.value = Math.pow(parseFloat(result.value), 2);
  } catch {
    result.value = "Error";
  }
}

function squareRoot() {
  try {
    result.value = Math.sqrt(parseFloat(result.value));
  } catch {
    result.value = "Error";
  }
}

function percentage() {
  try {
    result.value = parseFloat(result.value) / 100;
  } catch {
    result.value = "Error";
  }
}

function toggleSign() {
  try {
    result.value = parseFloat(result.value) * -1;
  } catch {
    result.value = "Error";
  }
}


const skills = document.querySelectorAll('.skill');
let index = 0;

function showNextSkill() {
  skills.forEach((skill, i) => {
    skill.style.transform = `translateX(-${index * 100}%)`;
  });
  index = (index + 1) % skills.length;
}

// Slide every 2.5 seconds
setInterval(showNextSkill, 2500);