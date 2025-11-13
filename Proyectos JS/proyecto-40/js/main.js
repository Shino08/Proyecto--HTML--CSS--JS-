window.addEventListener("load", () => {

    let stars = document.querySelectorAll(".stars");

    stars.forEach((star, i) => {

        star.addEventListener("mouseover", () => {

            stars.forEach(star => {
                if (star.classList.contains("active")) {
                    star.classList.remove("active");
                }
            })

            for (let count = 0; count < i; count++) {
                
                let starActual = stars[count];

                if (!starActual.classList.contains("active")) {
                    starActual.classList.add("active");
                }

            }

            star.classList.add("active");

        })

    })

})