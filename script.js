const myContainer = document.querySelector(".container");
const myResetBn = document.querySelector(".resetBn");

function createGrid(gridSize) {
  myContainer.innerHTML = "";

  for(let i = 0; i < gridSize * gridSize; i ++) {
    const square = document.createElement("div");
    const squareSize = 500 / gridSize;
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.addEventListener("mouseover", () => {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      
      if(!square.dataset.base) {
        square.dataset.base = `${r},${g},${b}`;
        square.dataset.hover = 1;
        square.style.backgroundColor = `rgb(${r},${g},${b})`;
      } else {
        const h = Number(square.dataset.hovers) + 1;
        square.dataset.hovers = h;
        const [br, bg, bb] = square.dataset.base.split(`,`).map(Number);
        const factor = Math.max(0, 1 - h / 10);
        const nr = Math.round(br * factor);
        const ng = Math.round(bg * factor);
        const nb = Math.round(bb * factor);
        square.style.backgroundColor = `rgb(${nr},${ng},${nb})`;
      }

      console.log("hover!", i);
      square.classList.add("colored");
    });
  myContainer.appendChild(square);
  }  

}

createGrid(16);

myResetBn.addEventListener("click", () => {
  let gridSize = prompt("How many squares do you want to make? Up to 100")
  gridSize = Math.min(Number(gridSize), 100);
  if (gridSize > 0) createGrid(gridSize);

});

console.log(myContainer);
console.log(document.querySelectorAll(".container div").length);
