window.addEventListener("DOMContentLoaded", event =>{
    let number = 0;
    let result = false;

    do {
        number = parseInt(prompt("Introduce un numero", 0));
    } while (number <= 0);

    function par(x) {
        if (x%2 == 0) {
         return true   
        } else {
            return false;
        }
    }

    result = par(number);

    let resultado = document.querySelector(".container")
    let succes  = "El numer "+number+" es impar"


    if (result == true) {
        
        succes  = "El numer "+number+" es par";

    }

    console.log(succes);
    alert(succes);
    resultado.innerHTML = `<h1> ${succes} </h1>`;
})