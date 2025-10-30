const buttons = document.querySelectorAll('input[type="button"]');
let expression = "";
let afichresult = document.getElementById('afichageResultat');
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let val = btn.value;
        if (val === "=") {
            try {
                expression = eval(expression);
            } catch {
                expression = "EREOR";

            }
        } else if (val === "C") {
            expression = "";
        } else {
            expression += val;
        }
        afichresult.value = expression;
    })
})