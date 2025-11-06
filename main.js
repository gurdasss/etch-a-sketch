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

const newPadButton = document.querySelector("#new-pad-btn");
newPadButton.addEventListener("click", () => {
  prompt("New Grid Size Rows x Columns (e.g. 4x4):");
});

initializeGrid(16, 16);
