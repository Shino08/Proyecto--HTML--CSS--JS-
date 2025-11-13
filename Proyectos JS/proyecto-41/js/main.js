window.addEventListener("load", (event) => {

    let articles = document.querySelectorAll(".article");

    let show = () => {

        let windowHeight = window.innerHeight;

        articles.forEach(article => {

            let articleHeight = article.getBoundingClientRect().top;

            if (articleHeight < windowHeight) {

                article.classList.add("articles__show");

            } else {
                
                article.classList.remove("articles__show");
            }
        })

    }

    show();

    window.addEventListener("scroll", show);

})