let marcas = [
    {
        marca: "Lamborghini",
        modelos: ["class a", "class b", "class c"]
    },
    {
        marca: "Mercedes",
        modelos: ["McLaren", "class b", "class c"]
    },
    {
        marca: "Chevrolet",
        modelos: ["camaro", "class b", "class c"]
    },
]

function mostrar(datos) {
    let cajaMarcas = document.querySelector("#container");

    datos.forEach(carros => {
        
        cajaMarcas.innerHTML += `<h1> ${carros.marca}</h1>`;

        cajaMarcas.innerHTML += `<ul>`;

        carros.modelos.forEach(modelo => {
            cajaMarcas.innerHTML += `<li>${carros.modelos}</li>`;

        });

        cajaMarcas.innerHTML += `</ul>`;



    });
}

mostrar(marcas);