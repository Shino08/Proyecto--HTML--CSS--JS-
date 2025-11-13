window.addEventListener("DOMContentLoaded", () => {

    let span = document.querySelectorAll(".social__number");
    let counter = 0;

    span.forEach(sp => {

        let max = parseInt(sp.getAttribute("data-target"));
        
        let inter = setInterval( () => {
            
            let actual = parseInt(sp.innerHTML);
            counter = max / 300;

            if (actual > max) {
                sp.innerHTML = max
                clearInterval(inter);
            } else {
                sp.innerHTML = Math.ceil(counter + actual);
            }

        }, 5);


    })

})