window.addEventListener("load", (event) => {

    let btnPrev = document.querySelector(".main__prev");
    let btnNext = document.querySelector(".main__next");
    let sildes = document.querySelectorAll(".slides__item");

    let count = 0;

    btnNext.addEventListener("click", () => {

        count++;

        if (count > sildes.length - 1) {
            count = 0;
        }

        show();
    });

    btnPrev.addEventListener("click", () => {

        count--;

        if (count < 0) {
            count = sildes.length - 1;
        }

        show();
    });

    let show = () => {

        sildes.forEach((slide, i) => {

            slide.style.transform = `translateX(${100 * (i - count)}%)`;
        })
    }

    show();

})