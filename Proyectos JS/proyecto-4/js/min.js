let sueldo = parseInt(prompt("Cuanto cobras?", 0))
let bueno = document.getElementById("resultado");

switch (sueldo) {
    case 500:

        bueno.innerHTML = "Trabajas media jornada";

    break;

    case 750:

        bueno.innerHTML = "Tu sueldo es bueno";

    break;

    case 9000:

        bueno.innerHTML = "Disfruta";

    break;

    default:
        bueno.innerHTML = "eres un estudiante";
    break;
}



