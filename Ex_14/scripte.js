const elements = document.querySelectorAll(".element");
const div2 = document.getElementById("div2");


elements.forEach(el => {
  el.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text", e.target.id); 
  });
});


div2.addEventListener("dragover", e => e.preventDefault());


div2.addEventListener("drop", e => {
  e.preventDefault();
  const id = e.dataTransfer.getData("text");
  const el = document.getElementById(id);
  div2.appendChild(el); 

  
});
