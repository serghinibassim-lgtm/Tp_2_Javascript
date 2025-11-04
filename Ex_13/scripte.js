


document.getElementById('starProgression').addEventListener('click',()=>{
let Animationbar=document.getElementById('barPAnimation');
 let width = 0;

  let interval = setInterval(() => {
    if (width >= 100) {      
      clearInterval(interval);
    } else {
      width += 5;           
      Animationbar.style.width = width + "%"; 
    }
  }, 500);
});