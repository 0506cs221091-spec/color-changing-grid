let grid = document.getElementById("grid");


for (let i = 0; i < 20; i++) {
  let div = document.createElement("div");
  div.classList.add("box");
  grid.appendChild(div);
}
function generatecolor() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);

  let  b= Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;

}

grid.addEventListener("click",(e)=>{
  if(e.target.classList.contains("box")){
    e.target.style.backgroundColor=generatecolor();
  }
})
grid.addEventListener("dblclick", function (e) {
  if (e.target.classList.contains("box")) {
    e.target.style.backgroundColor = "lightgray";
  }
});