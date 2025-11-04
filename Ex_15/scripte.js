const chand_mod = document.getElementById('mod_style');
const textButton = document.getElementById('mod_txt');
chand_mod.addEventListener('click', () => {
    document.body.classList.toggle("somber_mod");
    if (document.body.classList.contains("somber_mod")) {
        localStorage.setItem('mode', 'sombre')
        textButton.textContent = "clair mode"
    } else {
        localStorage.setItem('mode', 'clair')
        textButton.textContent = "somber mode"
    }

});

window.addEventListener('load', () => {
    const mod = localStorage.getItem('mode');
    if (mod === 'sombre') {
        document.body.classList.add('somber_mod');
        textButton.textContent = "clair mode";
    } else {
        document.body.classList.remove('somber_mod');
        textButton.textContent = "somber mode";
    }

});