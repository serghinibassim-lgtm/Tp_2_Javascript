
const suivant = document.getElementById('suivant');
const precedent = document.getElementById('precedent');

let i = 1;

suivant.addEventListener('click', () => {
    let image = document.getElementById('images');
    i++;
    if (i < 5) {
        image.src = `images/img${i}.jpg`;
    } else {
        i = 1;
        image.src = `images/img${i}.jpg`;
    }

});

precedent.addEventListener('click', () => {
    let image = document.getElementById('images');
    i--;
    if (i > 0) {

        image.src = `images/img${i}.jpg`;
    } else {
        i = 4;
        image.src = `images/img${i}.jpg`;
    }
});