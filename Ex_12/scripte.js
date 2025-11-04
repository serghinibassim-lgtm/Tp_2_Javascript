let  container=document.getElementById('container');
for(let i=1;i<5;i++){
let divv=document.createElement('div');
divv.textContent="div"+i;
divv.style.border="1px solid black";
divv.style.margin="5px";
divv.style.padding="10px"
divv.style.backgroundColor="aqua";
container.appendChild(divv);
}
container.style.display="grid";
container.style.gap="20px";
container.style.padding="20px";



window.addEventListener('resize',()=>{
    let widthActual=window.innerWidth;
  
    if(widthActual>750){
        container.style.gridTemplateColumns="1fr 1fr";

    }else{
        container.style.gridTemplateColumns="1fr"
    }

});