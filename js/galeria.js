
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
const contenedorGaleria = document.querySelector("#contenedorGaleria");
const botonesFiltro = document.querySelectorAll(".boton-filtro");

// ARMA LA GALERIA CON IMAGEN GRANDE Y ANIO DE A DOS TARJETAS POR FILA
const mostrarGaleriaPorBoton = (categoriaElegida) => {
    if (!contenedorGaleria) {
        return;
    }

    // BOTONES CIRCULARES IZQUIERDA Y DERECHA
    const btnAnterior = document.createElement("button");
    btnAnterior.type = "button";
    btnAnterior.classList.add("boton-desplazamiento");
    btnAnterior.innerText = "<";

    const btnSiguiente = document.createElement("button");
    btnSiguiente.type = "button";
    btnSiguiente.classList.add("boton-desplazamiento");
    btnSiguiente.innerText = ">";

    const barraBotones = document.createElement("div");
    barraBotones.classList.add("controles-discografia");
    barraBotones.append(btnAnterior, btnSiguiente);

    // FILA HORIZONTAL SIN BARRA
    const cajaOscura = document.createElement("div");
    cajaOscura.classList.add("contenedor-lineatiempo");

    const filaHorizontal = document.createElement("div");
    filaHorizontal.id = "lineadetiempo";
    filaHorizontal.classList.add("galeria-de-a-dos");

    for (let i = 0; i < elementosGaleria.length; i++) {
        const item = elementosGaleria[i];
        const coincide = categoriaElegida === "todos" || item.categoria === categoriaElegida;

        if (coincide) {
            const tarjeta = document.createElement("article");
            tarjeta.classList.add("album", "tarjeta-grande", "tarjeta-solo-foto");

            // CREA LA ETIQUETA IMG CON SU RUTA Y TEXTO ALTERNATIVO
            const img = document.createElement("img");
            img.src = item.src;
            img.alt = item.alt;

            const anio = document.createElement("p");
            anio.classList.add("año");
            anio.innerText = item.anio;

            tarjeta.append(img, anio);
            filaHorizontal.append(tarjeta);
        }
    }

    cajaOscura.append(filaHorizontal);
    contenedorGaleria.replaceChildren(barraBotones, cajaOscura);

    // DESPLAZAMIENTO LADO A LADO DE A DOS TARJETAS
    btnAnterior.addEventListener("click", () => {
        filaHorizontal.scrollBy({
            left: -filaHorizontal.clientWidth,
            behavior: "smooth"
        });
    });

    btnSiguiente.addEventListener("click", () => {
        filaHorizontal.scrollBy({
            left: filaHorizontal.clientWidth,
            behavior: "smooth"
        });
    });
};

// CONECTA LOS BOTONES DE FILTRO E INICIA CON TODAS
if (contenedorGaleria && botonesFiltro.length > 0) {
    mostrarGaleriaPorBoton("todos");

    botonesFiltro.forEach((boton) => {
        boton.addEventListener("click", (e) => {
            const filtro = e.currentTarget.getAttribute("data-filtro");

            botonesFiltro.forEach((btn) => {
                btn.classList.remove("activo");
                btn.setAttribute("aria-pressed", "false");
            });

            e.currentTarget.classList.add("activo");
            e.currentTarget.setAttribute("aria-pressed", "true");

            mostrarGaleriaPorBoton(filtro);
        });
    });
}