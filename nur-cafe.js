const cafe = { title: "Cafe" };
console.log(cafe.title);
console.log("Cafe webpage ready!");

function remaining(budget, spend) {
  return budget - spend;
}
const left = remaining(100, 30);
console.log(left);

const school = "FSMVU";
console.log(school.length);
console.log(school.toLowerCase());
const message = "Hello " + school;
console.log(message);

console.log(window.innerWidth);
console.log(window.innerHeight);
console.log(document.URL);
console.log(document.title);

const first = document.getElementById("status");
const second = document.querySelector("#intro");
console.log(first);
console.log(second);

const intro = document.querySelector("#intro");
console.log(intro.className);

// Show an alert when the discount button is clicked
function showMessage() {
  alert("20% off all coffees today!");
}

function report(event) {
  console.log(event.type);
}

const button = document.querySelector("#discount");
button.addEventListener("click", showMessage);
button.addEventListener("mouseover", report);
button.addEventListener("mouseout", report);
button.addEventListener("mousedown", report);
button.addEventListener("mouseup", report);

// Show a greeting while the visitor types their name
const nameInput = document.querySelector("#name");

function showKey(event) {
  console.log(event.type, event.key);
}

nameInput.addEventListener("keydown", showKey);
nameInput.addEventListener("keyup", showKey);

const statusText = document.querySelector("#status");

function greet() {
  statusText.textContent = "Hello, " + nameInput.value;
}
nameInput.addEventListener("input", greet);
console.log(nameInput);
console.log(statusText);

// Count how many times the button was clicked
let count = 0;

function nextCount(current) {
  return current + 1;
}

function handleClick() {
  count = nextCount(count);
  statusText.textContent = "The button was clicked " + count + (count === 1 ? " time." : " times.");
}

button.addEventListener("click", handleClick);
