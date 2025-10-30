const soumettre = document.getElementById('soumettre');
let Name= document.getElementById('username');
let email = document.getElementById('emaile');
const emailError = document.getElementById('emailError');
const namelError = document.getElementById('nameError');



function isvalidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
soumettre.addEventListener('click',()=>{
    let inputEmail=email.value;
    let inputeName=Name.value;
    if(inputeName===""){
        namelError.textContent="veullez entre votre nome";
    }
    if(inputEmail===""){
        emailError.textContent="veuller entre votre Emaile";
    }else if(!isvalidEmail(inputEmail)){
emailError.textContent="Email n'est pas valide";
}
}) ;


