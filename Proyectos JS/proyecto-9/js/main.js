/* 
let suma = 0;
let num1 = parseInt(prompt("Ingrese un numero", 0));
let num2 = parseInt(prompt("Ingrese otro numero", 0));
let resultado = document.querySelector(".container");

function result(num1, num2) {
    suma = num1 + num2 + suma;
}

suma = result(num1, num2);

resultado.innerHTML += `<h2>La suma es de ${suma} </h2>
    <p> Los numeros utilizados fueron ${num1} y ${num2}`; */

//Curso
let result = 0;

function suma(...numbers) {
    
    let resultado = document.querySelector(".container");
    let numeros = document.querySelector(".numeros");

    numeros.innerHTML += "Los numeros que se han utilizado son estos: "
    
    for (let contador = 0; contador < numbers.length; contador++) {

        result = numbers[contador] + result;

        numeros.innerHTML += numbers[contador];

        if (contador !== numbers.length - 1) numeros.innerHTML += ", "
    }


    resultado.innerHTML += `El resultado es ${result}`;
}

suma(3,4,5,6,7,8,12)