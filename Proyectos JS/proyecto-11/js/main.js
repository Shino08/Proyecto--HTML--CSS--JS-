let frase = "Habla claro mano";

let palabra = prompt("En esta frase "+frase+", que palabra querrias reemplazar?");
let reemplazo = prompt("Has elegido reemplazar la palabra "+palabra+" por que palabra quieres sustituir?");

function reemplazar(palaO, palaR) {
    let buscar = frase.search(palaO);
    let fraseF = frase;

    if (buscar && buscar != -1) {

         fraseF = frase.replace(palaO, palaR);

    } else {
         fraseF = "Esa palabra no existe";
    }

    return fraseF;
}

alert(reemplazar(palabra, reemplazo));  