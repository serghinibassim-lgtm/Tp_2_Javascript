
 const div2=document.getElementById('div2');
 div2.addEventListener('mouseenter',()=>{
div2.style.background="green";
 });
  div2.addEventListener('mouseleave',()=>{
div2.style.background="";
 });

  const div1=document.getElementById('div1');
 div1.addEventListener('mouseenter',()=>{
div1.classList.add('div11');
 });
  div1.addEventListener('mouseleave',()=>{
div1.classList.remove('div11');
 });