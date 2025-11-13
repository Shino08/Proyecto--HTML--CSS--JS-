let marca = "nike";
let velocidad = 100;
let stock = true;
let modelos = ["chery", "toro", "socialista"];

let frase = `Hola, yo uso ${marca},
recorro una distancia de ${velocidad} km/h.

Dispones de estos modelos en stock ${stock}`;

modelos.forEach(modelo => {
    frase += `- ${modelo} <br/>`
})


let caja = document.querySelector("#container");

caja.innerHTML = frase;