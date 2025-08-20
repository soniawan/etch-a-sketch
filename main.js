const grid = document.querySelector(".grid");
const colorPanel = document.querySelector(".color-panel");
const colorBtn = document.querySelector(".color-btn");
const rainbowBtn = document.querySelector(".rainbow-btn");
const eraserBtn = document.querySelector(".eraser-btn");
const clearBtn = document.querySelector(".clear-btn");
const sizeBtn = document.querySelector(".size-btn");

let color = "#0000000";
let currentMode = "color";
let currentSize = 32;

window.onload = () => {
  createGrid(currentSize);
  colorBtn.classList.add("colored-button");
  colorPanel.value = color;
};

colorPanel.addEventListener("input", () => {
  color = colorPanel.value;
  currentMode = "color";
  updateButtonStates();
});

sizeBtn.addEventListener("click", () => {
  let size = getSize();
  if (size) {
    currentSize = size;
    createGrid(size);
  }
});

function createGrid(size) {
  grid.innerHTML = "";
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${size}, 1fr)`;

  let numDivs = size * size;
  for (let i = 0; i < numDivs; i++) {
    let div = document.createElement("div");
    grid.appendChild(div);
    div.addEventListener("mouseover", changeColor);
    div.addEventListener("mousedown", changeColor);
  }
}

let mouseDown = false;
document.body.addEventListener("mousedown", () => (mouseDown = true));
document.body.addEventListener("mouseup", () => (mouseDown = false));

function getSize() {
  let input = window.prompt(
    "Enter grid size between 1 and 100 (e.g., 32 for a 32x32 grid): "
  );

  if (input === "" || isNaN(input)) {
    window.alert("Please enter a valid number for the grid size.");
    return null;
  }

  input = parseInt(input, 10);

  if (input < 1 || input > 100) {
    window.alert("The grid size must be a number between 1 and 100.");
  }

  return input;
}

function changeColor(e) {
  if (e.type === "mouseover" && !mouseDown) return;

  if (currentMode === "rainbow") {
    const randomR = Math.floor(Math.random() * 256);
    const randomG = Math.floor(Math.random() * 256);
    const randomB = Math.floor(Math.random() * 256);
    e.target.style.backgroundColor = `rgb(${randomR}, ${randomG}, ${randomB})`;
  } else if (currentMode === "eraser") {
    e.target.style.backgroundColor = "#fefefe";
  } else {
    e.target.style.backgroundColor = color;
  }
}

function setMode(mode) {
  currentMode = mode;
  if (mode === "color") {
    color = colorPanel.value;
  }
  updateButtonStates();
}

function updateButtonStates() {
  colorBtn.classList.toggle("colored-button", currentMode === "color");
  rainbowBtn.classList.toggle("colored-button", currentMode === "rainbow");
  eraserBtn.classList.toggle("colored-button", currentMode === "eraser");
}

function reloadBoard() {
  grid.innerHTML = "";
  createGrid(currentSize);
}

colorBtn.addEventListener("click", () => setMode("color"));
rainbowBtn.addEventListener("click", () => setMode("rainbow"));
eraserBtn.addEventListener("click", () => setMode("eraser"));
clearBtn.addEventListener("click", reloadBoard);
