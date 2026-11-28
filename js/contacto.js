let formulario = document.querySelector("#formulario-contacto");
let nombre = document.querySelector("#nombre");
let email = document.querySelector("#email");
let asunto = document.querySelector("#asunto");
let mensaje = document.querySelector("#mensaje");
let respuesta = document.querySelector("#respuesta");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    if (nombre.value.trim() === "" ||
        email.value.trim() === "" ||
        asunto.value === "" ||
        mensaje.value.trim() === "") {

        respuesta.innerText = "Por favor, completá todos los campos.";
        
    } else if (nombre.value.trim().length < 2) {

        respuesta.innerText = "El nombre debe tener al menos 2 caracteres.";

    } else if (mensaje.value.trim().length < 10) {

        respuesta.innerText = "El mensaje debe tener al menos 10 caracteres.";

    } else {

        respuesta.innerText = "¡Gracias por compartir tu mensaje! El formulario se completó correctamente.";
        formulario.reset();

    }
});
