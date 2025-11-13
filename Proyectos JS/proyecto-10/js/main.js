let text = prompt("Ingrese una palabra");

function mayus(word) {
    let letra = word.toUpperCase();
    let contador = word.length;

    return "La palabra ha sido: "+letra+" y tiene "+contador+" letras";
}

alert(mayus(text));