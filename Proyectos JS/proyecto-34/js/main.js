window.addEventListener("load", () => {

    let main = document.querySelector(".container__main");
    let messages = document.querySelector(".main__messages");
    let form = document.querySelector(".main__form");
    let input = document.querySelector(".form__input");
    let loader = document.querySelector(".loader");

    
    let sendMessage = (e) => {
        e.preventDefault();
        
        let text = input.value;
        
        if (text.trim() != "") {
            messages.innerHTML += `
            <article class="messages">
            <p class="message__name">Shino</p>
            <p class="message__text">${text}</p>
            </article>
            `;
            
            input.value = "";
        }
        
    }

    setTimeout(() => {
        loader.style.display = "none";
        main.style.display = "flex";
    }, 5000)
    form.addEventListener("submit", sendMessage);
})