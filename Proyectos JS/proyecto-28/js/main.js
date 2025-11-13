window.addEventListener("load", () => {

    //seleccionar elementos del dom

    let number = document.querySelector(".load__number");
    let btn = document.querySelector(".load__btn");
    let complete = document.querySelector(".load__complete");
    let backgraound = document.querySelector(".main__background");

    //contadores

    let percent = 1;
    let blur = 30;

    btn.addEventListener("click", (event) => {

        btn.style.display = "none";

        let time = setInterval(() => {
            
            percent++;
            blur -= 30/100;

            if (percent > 100) {
                clearInterval(time);
                complete.style.display = "block";

            } else {
                number.innerHTML = percent+"%";
                backgraound.style.filter = `blur(${blur}px)`;
            }

        }, 20);

    });

})