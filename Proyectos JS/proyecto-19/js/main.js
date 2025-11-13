window.addEventListener("DOMContentLoaded", (event) => {

    //definir variables seleccionando elementos del dom

    let articles = document.querySelector(".layout__articles");
    let title = document.querySelector("#title");
    let subtitle = document.querySelector("#subtitle");
    let descrip = document.querySelector("#descripcion");
    let form = document.querySelector(".form__create");

    let newArticles = [];

    function createArticle() {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            if (title.value && subtitle.value && descrip.value) {
                let article = {
                    title: title.value,
                    subtitle: subtitle.value,
                    descrip: descrip.value
                }

                newArticles.push(article);
                localStorage.setItem("articles", JSON.stringify(newArticles));
                newArticles.reverse();
                mostrarArticulos();


            } else {
                alert("Faltan datos por rellenar");
            }

        });
    }



    function layoutArticles(article) {
        let layout = `
         <article class="layout__card">

                <header class="card__header">
                    <p class="header__author">
                        ${article.subtitle}
                    </p>
                </header>

                <div class="card__content">
                    <h2 class="content__title">
                    ${article.title}
                    </h2>

                    <p class="content__description">
                    ${article.descrip}
                    </p>

                    <button class="content__btn">Cambiar estilos</button>
                </div>
            </article>
        `;

        return layout;

    }

    function mostrarArticulos() {
        articles.innerHTML = "";
        newArticles = JSON.parse(localStorage.getItem("articles"));
        newArticles.reverse();

        if (newArticles.length > 0) {

            newArticles.forEach(article => {

                articles.innerHTML += layoutArticles(article);

            });
        }
    }

    createArticle()
    mostrarArticulos();

});