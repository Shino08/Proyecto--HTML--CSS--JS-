window.addEventListener("load", () => {

    let nav = document.querySelector(".container__nav");

    window.addEventListener("scroll", () => {

        if (document.documentElement.scrollTop > 200) {
            nav.classList.add("container__nav--fixed");

        } else{
            nav.classList.remove("container__nav--fixed");
        }
    })

})