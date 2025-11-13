window.addEventListener('load', () => {

    let controlRange = document.querySelector('.form__range');
    let controlNumber = document.querySelector('.form__number');
    let mainForm = document.querySelector(".form");
    let checkMinus = document.querySelector("#letras");
    let checkMayus = document.querySelector("#Mayusculas");
    let checkNumber = document.querySelector("#numeros");
    let checkSymbols = document.querySelector("#simbolos");
    let passwordDom = document.querySelector(".container__user")
    let valueRange = 5;

    controlRange.addEventListener("input", () => {
        valueRange = controlRange.value;
        controlNumber.innerText = valueRange;
    })

    function getLower() {
        return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
    }

    function getMayus() {
        return String.fromCharCode(Math.floor(Math.random() * 26) + 65);

    }

    function getNumber() {
        return String.fromCharCode(Math.floor(Math.random() * 10) + 48);

    }

    function getSymbol() {
        return String.fromCharCode(Math.floor(Math.random() * 15) + 33);

    }


    mainForm.addEventListener("submit", (e) => {

        e.preventDefault();

        let password = "";
        let count = 0;

        if (checkMinus.checked || checkMayus.checked || checkNumber.checked || checkSymbols.checked) {

            do {

                if (checkMinus.checked && count < valueRange) {
                    password += getLower();

                    count++;
                }

                if (checkMayus.checked && count < valueRange) {
                    password += getMayus();

                    count++;

                }

                if (checkNumber.checked && count < valueRange) {
                    password += getNumber();

                    count++;

                }

                if (checkSymbols.checked && count < valueRange) {
                    password += getSymbol();

                    count++;

                }

            } while (count < valueRange);


        }

        passwordDom.innerText = password;

    });

    let copyPass = document.querySelector(".generate__icon");

    copyPass.addEventListener("click", () => {

        let passwordCopy = passwordDom.innerText;

        navigator.clipboard.writeText(passwordCopy);

        alert("Copiado");

    })


})