// Alertas
//alert("hola");

//variable
let nombre = "Vasquez";
let altura = 1.6;

//constante
const apellido = "Uchiha";

//mostrar por consola
console.log(nombre);
console.log(altura);
//console.log(`Hola soy ${nombre}`);

// Concatenacion
let concatenacion = nombre + " " + apellido;
console.log(concatenacion);

// Seleccionar elementos de la pagina
let datos = document.querySelector("#datos");
let divnombres = document.querySelector("#nombres");
datos.innerHTML = `
    <h1> Soy el div (contenedor)</h1>
    <h2> Yo soy ${concatenacion}</h2>
    <h3> Mi altura es de ${altura}
`;

//condiciones
altura = 1.5;//reescribir la variable
if (altura >= 1.5 ) {
    datos.innerHTML +=` <h1> Felicidades </h1>`;
} else {
    datos.innerHTML +=` <h1> No eres alto</h1>`;
}
//bucles

for (let year = 2000; year <= 2005; year ++) {
    datos.innerHTML += `<h2>Estamos en el: ${year}</h2>`;
//datos.innerHTML = `<h2>Estamos en el: ${year}`;    
}

// Arrays

let arrays = ["Charro", "Jose", "Puto"];
divnombres.innerHTML += `<h2> ${arrays}`;

/* divPaises.innerHTML = array[0];*/
divnombres.innerHTML += "<h1> Listado de nombres</h1><ul>";

 arrays.forEach(arrays => {
    divnombres.innerHTML += "<li>"+arrays+"</li>";
})
 
    for(let array of arrays ){
        divnombres.innerHTML += "<li>" +array+ "</li>";
 }

 divnombres.innerHTML += "</ul>";

 // Funciones

 const informacion = (nombre, altura) => {
    let dato = `
    <h1> Soy la caja de datos</h1>
    <h2> Mi nombre es: ${nombre}</h2>
    <h3> Mi estatura es de: ${altura} cm</h3>
    `;

    return dato;
 }

const imprimir = () => {
    let data = document.querySelector("#data");
    data.innerHTML = informacion("Jose", 20);
}

//llamar funcion
imprimir();

//  console.log(informacion("Jose", 20));

