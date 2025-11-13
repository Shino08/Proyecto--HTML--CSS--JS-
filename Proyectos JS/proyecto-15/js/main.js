window.addEventListener("DOMContentLoaded", () => {

    //Array con todas las cards
    let cards = document.querySelectorAll(".layout__card");

    cards.forEach(card => {

        //crear elemento
        let btn = document.createElement("button");
        //Agregar texto al boton
        let texto = document.createTextNode("Eliminar tarjeta");

        btn.classList.add("content__btn");
        //agregar contenido al boton (texto)
        btn.appendChild(texto);

        card.children[1].appendChild(btn);
    });
});