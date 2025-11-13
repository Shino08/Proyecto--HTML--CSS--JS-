window.addEventListener("DOMContentLoaded", () => {

    //Seleccionar elementos del dom y guardarlos en variables

    let btnPrev = document.querySelector(".btn__prev");
    let btnNext = document.querySelector(".btn__next");
    let progressBar = document.querySelector(".steps__bar");
    let stepsCircles = document.querySelectorAll(".steps__step");

    let progress = 0; //altura barra progreso
    let counter = 1; //contador de pasos

    btnNext.addEventListener("click", () => {

        counter++;
        progress += 25;
        
        
        if (counter > stepsCircles.length) {
            counter = stepsCircles.length;
            progress = 100;
        }
        
        progressBar.style.height = progress+"%";

        // Deshabilitar botones
        disable(progress);
        //Activar bordes
        borderActive();
    });

    btnPrev.addEventListener("click", () => {

        counter--;
        progress -= 25;
        
        
        if (counter < 1) {
            counter = 1;
            progress = 0;
        }
        
        progressBar.style.height = progress+"%";

        // Deshabilitar botones
        disable(progress);
        //Activar border
        borderActive();
    });



    let disable = (progress) => {
        if (progress >= 100) {
            btnNext.setAttribute("disabled", "true");
            btnNext.classList.add("disable");
        } else{
            btnNext.removeAttribute("disabled", "true");
            btnNext.classList.remove("disable");
            
        }

        if(progress <= 0){
            btnPrev.setAttribute("disabled", "true");
            btnPrev.classList.add("disable");
        } else {
            btnPrev.removeAttribute("disabled", "true");
            btnPrev.classList.remove("disable");

        }
    }

    let borderActive = () => {
        stepsCircles.forEach((step, i) => {

            if (counter > i) {
                step.classList.add("active");
                step.lastElementChild.style.opacity = 1;
            } else {
                step.classList.remove("active");
                step.lastElementChild.style.opacity = 0;
                
            }
        });
    }

});