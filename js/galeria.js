
const elementosGaleria = [
    // CATEGORIA BANDA
    {
        anio: "1984",
        categoria: "banda",
        src: "img/banda-1.jpg",
        alt: "Retrato grupal de Queen con iluminacion azul en la epoca de The Works"
    },
    {
        anio: "1989",
        categoria: "banda",
        src: "img/banda-2.jpg",
        alt: "Los cuatro integrantes de Queen sentados en sillas sobre fondo azul"
    },
    {
        anio: "1974",
        categoria: "banda",
        src: "img/banda-3.jpg",
        alt: "Queen con anteojos de sol y vestuario de la epoca de Queen II"
    },
    {
        anio: "1976",
        categoria: "banda",
        src: "img/banda-4.jpg",
        alt: "Sesion fotografica de Queen en Tokio durante la gira de A Night at the Opera"
    },
    {
        anio: "1976",
        categoria: "banda",
        src: "img/banda-5.jpg",
        alt: "Integrantes de Queen sosteniendo discos de oro y platino en Londres"
    },
    {
        anio: "1974",
        categoria: "banda",
        src: "img/banda-6.jpg",
        alt: "Los cuatro integrantes de Queen caminando por la calle en abril de 1974"
    },
    {
        anio: "1975",
        categoria: "banda",
        src: "img/banda-7.jpg",
        alt: "Queen sentado sobre una alfombra roja al aire libre durante la gira en Japon"
    },
    {
        anio: "1975",
        categoria: "banda",
        src: "img/banda-8.jpg",
        alt: "Retrato de Queen al aire libre con Freddie Mercury apoyando el brazo en Roger Taylor"
    },

    // CATEGORIA ESCENARIO
    {
        anio: "1980",
        categoria: "escenario",
        src: "img/escenario1.jpg",
        alt: "Freddie Mercury, John Deacon y Brian May sobre el escenario durante The Game Tour"
    },
    {
        anio: "1980",
        categoria: "escenario",
        src: "img/escenario2.jpg",
        alt: "Freddie Mercury con remera sin mangas y Brian May con su guitarra en vivo"
    },
    {
        anio: "1980",
        categoria: "escenario",
        src: "img/escenario3.jpg",
        alt: "Freddie Mercury saltando en escena con remera de Flash junto a la banda"
    },
    {
        anio: "1977",
        categoria: "escenario",
        src: "img/escenario4.jpg",
        alt: "John Deacon al bajo y Freddie Mercury cantando bajo luces rojas en vivo"
    },
    {
        anio: "1978",
        categoria: "escenario",
        src: "img/escenario5.jpg",
        alt: "Freddie Mercury con pie de microfono y John Deacon al bajo sobre el escenario"
    },
    {
        anio: "1981",
        categoria: "escenario",
        src: "img/escenario6.jpeg",
        alt: "Roger Taylor tocando la bateria rodeado de iluminacion en vivo"
    },
    {
        anio: "1977",
        categoria: "escenario",
        src: "img/escenario7.jpg",
        alt: "John Deacon tocando el bajo en escena en una toma en blanco y negro"
    },
    {
        anio: "1979",
        categoria: "escenario",
        src: "img/escenario8.jpg",
        alt: "Brian May tocando su guitarra en pleno concierto"
    },

    // CATEGORIA RETRATOS
    {
        anio: "1980",
        categoria: "retratos",
        src: "img/retrato-1.jpeg",
        alt: "Retrato de Freddie Mercury con bigote sobre fondo verde"
    },
    {
        anio: "1980",
        categoria: "retratos",
        src: "img/retrato-2.jpeg",
        alt: "Retrato de Brian May con chaleco claro sobre fondo degradado"
    },
    {
        anio: "1980",
        categoria: "retratos",
        src: "img/retrato-3.jpeg",
        alt: "Retrato de Roger Taylor sobre fondo rojo"
    },
    {
        anio: "1980",
        categoria: "retratos",
        src: "img/retrato-4.jpeg",
        alt: "Retrato de John Deacon sobre fondo rojo y verde"
    },
    {
        anio: "1975",
        categoria: "retratos",
        src: "img/retrato-5.jpg",
        alt: "Mosaico en blanco y negro con retratos de Freddie Mercury, Brian May, Roger Taylor y John Deacon"
    },
    {
        anio: "1974",
        categoria: "retratos",
        src: "img/retrato-6.jpg",
        alt: "Mosaico sobre fondo rojo con retratos de Freddie Mercury, John Deacon, Roger Taylor y Brian May"
    },
    {
        anio: "1974",
        categoria: "retratos",
        src: "img/retrato-7.jpg",
        alt: "Mosaico con retratos individuales de los cuatro integrantes de Queen"
    },
    {
        anio: "1981",
        categoria: "retratos",
        src: "img/retrato-8.jpg",
        alt: "Composicion en blanco y negro con franjas del rostro de los cuatro integrantes"
    }
];
// busca en el html el elemento donde se van a colocar las imagenes
const contenedorGaleria = document.querySelector("#contenedorGaleria");
// busca todos los botones que sirven para filtrar las imagenes
const botonesFiltro = document.querySelectorAll(".boton-filtro");

// funcion que crea y muestra las imagenes segun la categoria seleccionada
const mostrarGaleriaPorBoton = (categoriaElegida) => {
     // comprueba que exista el contenedor de la galeria
    // si no existe, termina la funcion para evitar errores
    if (!contenedorGaleria) {
        return;
    }

   

    // crea el boton para desplazarse hacia las imagenes anteriores
    
    const btnAnterior = document.createElement("button");
    btnAnterior.type = "button";
    btnAnterior.classList.add("boton-desplazamiento");
    btnAnterior.innerText = "〈";

    // crea el boton para desplazarse hacia las imagenes siguientes

    const btnSiguiente = document.createElement("button");
    btnSiguiente.type = "button";
    btnSiguiente.classList.add("boton-desplazamiento");
    btnSiguiente.innerText = "〉";

    // crea un contenedor para agrupar los dos botones

    const barraBotones = document.createElement("div");
    barraBotones.classList.add("controles-discografia");
     
    // agrega los botones dentro de la barra

    barraBotones.append(btnAnterior, btnSiguiente);

    // crea el contenedor que rodea la fila de imagenes
    const cajaOscura = document.createElement("div");
    cajaOscura.classList.add("contenedor-lineatiempo");

    // crea la fila horizontal donde se van a colocar las tarjetas
   
    const filaHorizontal = document.createElement("div");
    filaHorizontal.id = "lineadetiempo";
    filaHorizontal.classList.add("galeria-de-a-dos");
   
    // recorre todos los elementos guardados en el arreglo
   
    for (let i = 0; i < elementosGaleria.length; i++) {
         
        // guarda el elemento actual para poder acceder a sus datos
        
         const item = elementosGaleria[i];
        
        // comprueba si la imagen pertenece a la categoria seleccionada
        // si se eligio todos, muestra todas las imagenes sin filtrar
       
        const coincide = categoriaElegida === "todos" || item.categoria === categoriaElegida;
 
        // si la imagen coincide con el filtro, crea su tarjeta
       
        if (coincide) {
            const tarjeta = document.createElement("article");
            tarjeta.classList.add("album", "tarjeta-grande", "tarjeta-solo-foto");

            // CREA LA ETIQUETA IMG CON SU RUTA Y TEXTO ALTERNATIVO
           
            const img = document.createElement("img");
            img.src = item.src;
            img.alt = item.alt;
           
            // crea un parrafo para mostrar el anio de la fotografia
           
            const anio = document.createElement("p");
            anio.classList.add("año");
            anio.innerText = item.anio;
           
            // agrega la imagen y el anio dentro de la tarjeta
           
            tarjeta.append(img, anio);\
           
            // agrega la tarjeta a la fila horizontal de la galeria
           
            filaHorizontal.append(tarjeta);
        }
    }

    // coloca la fila de imagenes dentro de su contenedor
    cajaOscura.append(filaHorizontal);
     // reemplaza el contenido anterior de la galeria por los nuevos botones y tarjeta
    contenedorGaleria.replaceChildren(barraBotones, cajaOscura);

    // DESPLAZAMIENTO LADO A LADO DE A DOS TARJETAS

    // agrega una accion al boton anterior cuando se hace clic

    btnAnterior.addEventListener("click", () => {
        // desplaza la galeria hacia la izquierda
        // clientWidth indica el ancho visible de la fila
        // behavior smooth hace que el movimiento sea gradual
        filaHorizontal.scrollBy({
            left: -filaHorizontal.clientWidth,
            behavior: "smooth"
        });
    });
// agrega una accion al boton siguiente cuando se hace clic
    btnSiguiente.addEventListener("click", () => {

        // desplaza la galeria hacia la derecha
        // utiliza el ancho visible de la fila como distancia
        filaHorizontal.scrollBy({
            left: filaHorizontal.clientWidth,
            behavior: "smooth"
        });
    });
};

// comprueba que existan el contenedor y los botones de filtro antes de iniciar
if (contenedorGaleria && botonesFiltro.length > 0) {
        // muestra todas las imagenes al cargar la pagina por primera vez
    mostrarGaleriaPorBoton("todos");


    botonesFiltro.forEach((boton) => {
        // espera a que el usuario haga clic en uno de los botones
        boton.addEventListener("click", (e) => {

            // obtiene el valor de data-filtro del boton seleccionado
            const filtro = e.currentTarget.getAttribute("data-filtro");

            // recorre todos los botones para quitarles el estado activo

            botonesFiltro.forEach((btn) => {
                btn.classList.remove("activo");
                  // indica que estos botones no estan seleccionados
                btn.setAttribute("aria-pressed", "false");
            });
 // marca como activo el boton que el usuario selecciono
            e.currentTarget.classList.add("activo");
               // indica que el boton seleccionado esta presionado
            e.currentTarget.setAttribute("aria-pressed", "true");
 // vuelve a mostrar la galeria aplicando la categoria elegida
            mostrarGaleriaPorBoton(filtro);
        });
    });
}