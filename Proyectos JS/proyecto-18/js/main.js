window.addEventListener("DOMContentLoaded", (event) => {

    //variables para los contadores
    let cronomin = document.querySelector(".crono__min");
    let cronosec = document.querySelector(".crono__sec");

    //variables para los botones
    let btnStart = document.querySelector(".layout__start");
    let btnStop = document.querySelector(".layout__stop");

    //variables para minutos y segundos
    let minutes = 0;
    let seconds = 0;
    let time = null;

    let start = () => {

        if (!time) {
            time = setInterval(() => {
                seconds++;

                if (seconds == 60) {
                    minutes++;
                    seconds = 0;
                }

                if (minutes >= 60) {
                    alert("Te has pasado de tiempo tio");
                    clearInterval(time);

                }

                if (seconds < 10) {
                    
                    cronosec.innerHTML = "0" + seconds;
                } else {
                    cronosec.innerHTML = seconds;

                }

                if (minutes < 10) {
                    
                    cronomin.innerHTML = "0" + minutes;
                } else {
                    cronomin.innerHTML = minutes;

                }

/* 
                console.log("un minuto: " + minutes);
                console.log("un segundo: " + seconds); */


            }, 1000);

        }


    };

    //boton inicio

    btnStart.addEventListener("click", () => {
        start();
    })

    //boton Detener

    btnStop.addEventListener("click", () => {
        if (time) {
            clearInterval(time)
            time = null;
        }
    })


})