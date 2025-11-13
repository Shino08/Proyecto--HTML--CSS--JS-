window.addEventListener("load", () => {
    let container = document.querySelector(".container");
    let upButton = document.querySelector(".btns__up");
    let downButton = document.querySelector(".btns__down");
    let left = document.querySelector(".container__left");
    let right = document.querySelector(".container__right");
    let sliderLength = document.querySelectorAll(".left__bg");
    let sliderIndex = 0;

    // Verifica que los elementos existan
    if (!container || !upButton || !downButton || !left || !right || sliderLength.length === 0) {
        console.error("Uno o más elementos no se encontraron en el DOM.");
        return;
    }

    // Configura la posición inicial de right
    right.style.top = `-${(sliderLength.length - 1) * 100}vh`;

    let actions = (action) => {
        if (action == "up") {
            sliderIndex++;
            if (sliderIndex > sliderLength.length - 1) {
                sliderIndex = 0;
            }
        } else if (action == "down") {
            sliderIndex--;
            if (sliderIndex < 0) {
                sliderIndex = sliderLength.length - 1;
            }
        }

        let windowHeight = container.clientHeight;
        left.style.transform = `translateY(-${sliderIndex * windowHeight}px)`;
        right.style.transform = `translateY(${sliderIndex * windowHeight}px)`;
    };

    upButton.addEventListener("click", () => {
        actions("up");
    });

    downButton.addEventListener("click", () => {
        actions("down");
    });
});