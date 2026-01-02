let screen = document.getElementById("screen");
let btn = document.getElementById("btn");
let copy = document.getElementById("copy");
let strengthText = document.getElementById("strength");
let historyList = document.getElementById("history");
let clearBtn = document.getElementById("clearHistory");

let history = [];

/* Load history from localStorage */
let savedHistory = JSON.parse(localStorage.getItem("passwordHistory"));
if (savedHistory) {
  history = savedHistory;
  updateHistory();
}

btn.addEventListener("click", generatePassword);

function generatePassword() {

  let length = document.getElementById("length").value;
  let useUpper = document.getElementById("upper").checked;
  let useLower = document.getElementById("lower").checked;
  let useNumber = document.getElementById("number").checked;
  let useSymbol = document.getElementById("symbol").checked;

  let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let lower = "abcdefghijklmnopqrstuvwxyz";
  let number = "0123456789";
  let symbol = "!@#$%^&*";

  let chars = "";
  if (useUpper) chars += upper;
  if (useLower) chars += lower;
  if (useNumber) chars += number;
  if (useSymbol) chars += symbol;

  if (chars === "") {
    screen.innerHTML = "Select options!";
    strengthText.innerHTML = "";
    return;
  }

  let password = "";

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  screen.innerHTML = password;
  checkStrength(password);

  // Save to history
  history.unshift(password);
  if (history.length > 5) history.pop();

  localStorage.setItem("passwordHistory", JSON.stringify(history));
  updateHistory();
}

function updateHistory() {
  historyList.innerHTML = "";

  history.forEach((pass) => {
    let li = document.createElement("li");
    li.innerText = pass;

    li.addEventListener("click", () => {
      navigator.clipboard.writeText(pass);
      alert("Password copied from history!");
    });

    historyList.appendChild(li);
  });
}

function checkStrength(password) {
  if (password.length < 6) {
    strengthText.innerHTML = "Weak ❌";
    strengthText.style.color = "red";
  }
  else if (
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  ) {
    strengthText.innerHTML = "Strong ✅";
    strengthText.style.color = "lime";
  }
  else {
    strengthText.innerHTML = "Medium ⚠️";
    strengthText.style.color = "orange";
  }
}

copy.addEventListener("click", () => {
  if (screen.innerHTML !== "Password") {
    navigator.clipboard.writeText(screen.innerHTML);
    alert("Password copied!");
  }
});

clearBtn.addEventListener("click", () => {
  history = [];
  localStorage.removeItem("passwordHistory");
  updateHistory();
});