window.addEventListener("DOMContentLoaded", () => {

    //propiedades del JS
    console.log(screen.width, screen.height, window.location.href);

    let div = document.querySelector("#data");
    
    div.innerHTML += "<h2>Anchura: "+window.innerWidth+" pixeles </h2>";
    div.innerHTML += "<h2>Altura: "+window.innerHeight+" pixeles</h2>";
    div.innerHTML += "<h2>URL: "+window.location.href+"</h2>";

    window.open("https://www.google.com", "blank");
    
    
})