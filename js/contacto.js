//SELECCIONO LOS ELEMENTOS DEL FORMULARIO DEL HTML
let formulario = document.querySelector("#formulario-contacto");
let nombre = document.querySelector("#nombre");
let email = document.querySelector("#email");
let asunto = document.querySelector("#asunto");
let mensaje = document.querySelector("#mensaje");
let respuesta = document.querySelector("#respuesta");

//EVENTO QUE DETECTA CUANDO LA PERSONA INTENTA ENVIAR EL FORMULARIO
formulario.addEventListener("submit", function(event) {

//EVITA QUE LA PAGINA SE RECARGUE
    event.preventDefault();

//VERIFICA QUE NINGUN CAMPO ESTE VACIO
//trim() ELIMINA LOS ESPACIOS AL PRINCIPIO Y AL FINAL DEL TEXTO
    if (nombre.value.trim() === "" ||
        email.value.trim() === "" ||
        asunto.value === "" ||
        mensaje.value.trim() === "") {

//MUESTRA UN MENSAJE SI FALTA COMPLETAR ALGUN CAMPO
        respuesta.innerText = "Por favor, completá todos los campos.";
        
//COMPRUEBA QUE EL NOMBRE TENGA AL MENOS 2 CARACTERES
    } else if (nombre.value.trim().length < 2) {

//MUESTRA UN MENSAJE SI EL NOMBRE ES DEMASIANO CORTO
        respuesta.innerText = "El nombre debe tener al menos 2 caracteres.";

//COMPRUEBA QUE EL MENSAJE TENGA AL MENOS 10 CARACTERES
    } else if (mensaje.value.trim().length < 10) {

//MUESTRA UN MENSAJE SI EL MENSAJE ES DEMASIADO CORTO
        respuesta.innerText = "El mensaje debe tener al menos 10 caracteres.";

    } else {

//SI SE CUMPLE TODAS LAS CONDICIONES, MUESTRA UN MENSAJE
        respuesta.innerText = "¡Gracias por compartir tu mensaje! El formulario se completó correctamente.";
    
//LIMPIA LOS CAMPOS DEL FORMULARIO
        formulario.reset();

    }
});
