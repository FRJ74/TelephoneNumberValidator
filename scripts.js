const input = document.getElementById("user-input");
const check = document.getElementById("check-btn");
const clear = document.getElementById("clear-btn");
const results = document.getElementById("results-div");

const isValidUSNumber = (number) =>
  /^(1\s?)?(\(\d{3}\)|\d{3})([\s-]?)\d{3}([\s-]?)\d{4}$/.test(number);

// Pressing Enter in the input also clicks this button, as it submits the form.
check.addEventListener("click", (event) => {
  event.preventDefault();
  const number = input.value.trim();

  if (!number) {
    alert("Please provide a phone number");
    return;
  }

  const isValid = isValidUSNumber(number);
  results.innerText = `${isValid ? "Valid" : "Invalid"} US number: ${number}`;
  results.className = `validation-message ${isValid ? "success" : "error"}`;
});

clear.addEventListener("click", () => {
  results.innerText = "";
  results.className = "";
});
