const sueldos = [100, 200, 300, 400, 500];

let sueldo = parseInt(prompt("Cual es su sueldo?"));

function buscar(salarios, userSueldo) {
    
    let busqueda = salarios.filter(salario => salario >= userSueldo);

    let ordenar = busqueda.sort((a, b) => a - b);

    console.log("hay varios salarios mayores a "+userSueldo+", son estos");

    for(let i in ordenar) console.log(ordenar[i]);

}

buscar(sueldos, sueldo);