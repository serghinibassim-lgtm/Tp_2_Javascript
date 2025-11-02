document.getElementById('timer')
let i=0;
setInterval(()=>{
   i++; 
document.getElementById('timer').innerHTML=`${i}`;

},1000);