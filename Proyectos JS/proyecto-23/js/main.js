window.addEventListener("DOMContentLoaded", () => {

    let input = document.querySelector(".main__input");
    let main = document.querySelector(".container__form");
    let check = document.querySelector(".icon__check");
    let xmark = document.querySelector(".icon__xmark");

    input.addEventListener("focus", () => {
        main.classList.add("focus");
    })


    input.addEventListener("blur", () => {
        main.classList.add("focus");

    })

    input.addEventListener("keydown", () => {
        validate();
    })

    function validate() {
        let email = input.value;
        let pattern = /@.*\./;

        if (email.trim() != "" ) {
            
            let test = pattern.test(email);

            if (test) {
                check.classList.add('show');
                xmark.classList.remove('show');
            } else {
                check.classList.remove('show');
                xmark.classList.add('show');
            }

        }

    }
})