const mainContainer = document.querySelector("main");
// const CELL_SIZE = 128;
// const cell = document.createElement("div");
// cell.addEventListener("click", () => console.log("Yes!"));
// cell.setAttribute(
//   "style",
//   `width: ${CELL_SIZE}px; height: ${CELL_SIZE}px;
//   background-color: red;
//   flex: auto;`
// );

const DEFAULT_ROWS = 16;
const DEFAULT_COLS = 16;

function initializeGrid(rows, cols) {
  for (let i = 0; i < rows; ++i) {
    for (let j = 0; j < cols; ++j) {
      const cell = document.createElement("div");
      cell.addEventListener(
        "mouseenter",
        () => (cell.style.backgroundColor = "white")
      );
      mainContainer.append(cell);
    }
  }
}

function cleanCurrentCanvas() {
  while (mainContainer.hasChildNodes()) mainContainer.firstChild.remove();
}

function genNewCanvas() {
  const PATTERN = /^(\d+)\s*x\s*(\d+)$/i;

  let input = null;
  while (!PATTERN.test(input))
    input = prompt("New Grid Size Rows x Columns (e.g. 4x4):");

  const args = input.match(PATTERN);
  // args[0]: RxC
  // args[1]: R
  // args[2]: C
  cleanCurrentCanvas();
  initializeGrid(args[1], args[2]);
}

const newPadButton = document.querySelector("#new-pad-btn");
newPadButton.addEventListener("click", genNewCanvas);

initializeGrid(DEFAULT_ROWS, DEFAULT_COLS);
