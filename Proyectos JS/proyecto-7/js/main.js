let nacimiento = parseInt(prompt("Cuando naciste?", 0));

let actual = 2025 - nacimiento;

let mostrar = document.querySelector(".container");

mostrar.innerHTML += `<h2>Su edad es de ${actual}</h2>`;

