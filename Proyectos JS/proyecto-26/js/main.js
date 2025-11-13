window.addEventListener("DOMContentLoaded", () => {
    let gray = document.querySelector(".star--gray");
    let yellow = document.querySelector(".star--yellow");

    gray.addEventListener("click", () =>{
        yellow.classList.add("visible");
        gray.classList.add("yellow-color");
    });

    yellow.addEventListener("click", () =>{
        yellow.classList.remove("visible");
        gray.classList.remove("yellow-color");

    });

});