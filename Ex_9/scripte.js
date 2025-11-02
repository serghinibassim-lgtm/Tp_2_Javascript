
const Ajouter = document.getElementById('Ajouter');


var ListTache = document.getElementById('ListTach');
Ajouter.addEventListener('click', () => {
    let textInput = document.getElementById('textInput');

    let textTOAdd = textInput.value.trim();
    if (textTOAdd !== "") {
        var li = document.createElement("li");
        //li.appendChild(document.createTextNode(textTOAdd));
        li.innerHTML = `<div id="divTache"><h4 class="task_text">${textTOAdd}</h4><button class="suprimButton">suprimer</button><button class="modifierButton">modifer</button></div>`;
        ListTache.appendChild(li);
        textInput.value = "";

    }




});
ListTache.addEventListener('click', (e) => {
    if (e.target.classList.contains("suprimButton")) {
        e.target.parentElement.remove();
    }
    if (e.target.classList.contains("modifierButton")) {
        const h4 = e.target.parentElement.querySelector(".task_text");
        textInput.value = h4.textContent;
        e.target.closest("li").remove();
    }
});
