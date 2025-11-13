let tableContainer = document.querySelector("#tables");

let resultados = 0;
//bucle para sacar el numero de tablas
for (let i = 1; i <= 10; i++) {
    //plantilla
    tableContainer.innerHTML += `
        <div class="tablas">
            <h2 class="tabla">
            Tabla del ${i}
            </h2>

            <ul class="tabla__list tables__list--${i}" >

            <ul>
        </div>
    `;    
    //bucle para el numero de operaciones
    for (let j = 1; j <= 10; j++) {
        //Calcular el resultado
        resultados = i * j;

        //caja para el numero de operaciones

        let lista = document.querySelector(".tables__list--"+i);

/*         //imprimir las operaciones

        lista.forEach(list => {
            let id = list.getAttribute("data-id");
            //let id = i;

            if (id == i) { */
                lista.innerHTML += `<li class="list__item">${
                    i + " x " + j + " = " + resultados}</lis>`
       
                
    }
}