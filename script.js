const myContainer = document.querySelector(".container");
const myResetBn = document.querySelector(".resetBn");

for(let i = 0; i < 16*16; i ++) {
  const square = document.createElement("div");
  square.addEventListener("mouseover", () => {
    square.classList.add("colored");
});
  myContainer.appendChild(square);
}  


myResetBn.addEventListener("click", () => {
  let gridSize = prompt("How many squares do you want to make? Up to 100")
  gridSize = Math.min(Number(gridSize), 100);

  myContainer.innerHTML = "";
  myContainer.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`; 


  for(let i = 0; i < gridSize * gridSize; i ++) {
    const square = document.createElement("div");
    square.addEventListener("mouseover", () => {
      console.log("hover!", square);
      square.classList.add("colored");
  });
  myContainer.appendChild(square);
 }  
});

console.log(myContainer);
console.log(document.querySelectorAll(".container div").length);



