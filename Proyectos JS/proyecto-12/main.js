let animals = ["gato", "loro", "perro"];

const recorrer = () => {
    document.write("<h1> JS 12 </h1>");

    /*     for (let i = 0; i < animals.length; i++) {
            let p = `<p> Este animal es ${animals}</p>`;
    
            document.write(p);
        } */

    animals.forEach((animal) => {
        let p = `<p> Este animal es ${animal}</p>`;

        document.write(p);
    })
}

recorrer();