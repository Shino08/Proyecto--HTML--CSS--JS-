window.addEventListener("load", () => {

    let selection = document.querySelector(".select");
    let btn = document.querySelector(".selection__close");
    let select = document.querySelector(".selection__img");
    let imgSelect = document.querySelector(".img__selected");
    let images = document.querySelectorAll(".main__img") ;

    images.forEach(image => {

        image.addEventListener("click", () => {

            let img = image.querySelector(".img__item");

            imgSelect.setAttribute("src", img.getAttribute("src"));

            selection.classList.add("select__show");

        })

    })

    btn.addEventListener("click", () => {
        selection.classList.remove("select__show");
    })

})