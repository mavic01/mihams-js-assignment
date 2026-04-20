const input = document.getElementById("age");
const result = document.getElementById("result");

function handleInputChange(){

  const age = parseInt(input.value);

  if (input.value === "" || isNaN(age) || age < 0) {
    result.textContent = "";
    result.className = "";
    return;
  }
  if (age < 18) {
    result.textContent = "Minor";
    result.className = "minor";
  } else {
    result.textContent = "Adult";
    result.className = "adult";
  }
}

