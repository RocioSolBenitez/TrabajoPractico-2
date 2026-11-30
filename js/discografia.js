const albumes = [
    {
        nombre: "Queen",
        año: 1973,
        imagen: "img/album1.jpg",
        spotify: "https://open.spotify.com/album/28VpCXV4h5EgAAWGAnGu6x?si=yZTz8BcxSx6Dym1G6MFSdQ&utm_source=copy-link&sci=spotify%3Acard-config%3A5auW5lM0yL5dkafQKFuYc2"
    },
    {
        nombre: "Queen II",
        año: 1974,
        imagen: "img/album2.jpeg",
        spotify: "https://open.spotify.com/album/7qK4d2MZ3PaA63sg689CJr?si=sqsYF0B-T-2HdBCcSILSIw&utm_source=copy-link&sci=spotify%3Acard-config%3A6OVVnWvwNUmoasyNx13eIr"
    },
    {
        nombre: "Sheer Heart Attack",
        año: 1974,
        imagen: "img/album3.webp",
        spotify: "https://open.spotify.com/album/6uj0z3xtvQ8Y0UWevdQlIx?si=pse8bPDrTlCmUOCyLFnDew&utm_source=whatsapp&sci=spotify%3Acard-config%3A6LrgH65e59Q2PDGKgWiVGn"
    },
    {
        nombre: "A Night at the Opera",
        año: 1975,
        imagen: "img/album4.jpg",
        spotify: "https://open.spotify.com/album/1TkbyIkf6GSrO5e7gWS4AM?si=nuYNSidcSd63iMgKyifAew&utm_source=whatsapp&sci=spotify%3Acard-config%3A1NyT405O8zveQuh96G6HJW"
    },
    {
        nombre: "A Day at the Races",
        año: 1976,
        imagen: "img/album5.webp",
        spotify: "https://open.spotify.com/album/6o6PjyNMAOLGicYvCJ9EVw?si=idi0-pSPTHeN1cQN0cIf0w&utm_source=whatsapp&sci=spotify%3Acard-config%3A2lNsf53RpjKLpRY7ifN5YF"
    },
    {
        nombre: "News of the World",
        año: 1977,
        imagen: "img/album6.webp",
        spotify: "https://open.spotify.com/album/7hq6mnrJ7CWbemk6B3H8PJ?si=bMHWttsyT_OXZsDUDG4dvw&utm_source=whatsapp&sci=spotify%3Acard-config%3A7II8dVhNuF8yWwlUPkyGMy"
    },
    {
        nombre: "Jazz",
        año: 1978,
        imagen: "img/album7.webp",
        spotify: "https://open.spotify.com/album/1yzF0wUwJFgtkkXmKNe5BE?si=paiA9DdBQl-ZM7E_usTqeg&utm_source=whatsapp&sci=spotify%3Acard-config%3A11tsaveAXjAUmuzKXVNMc2"
    },
    {
        nombre: "The Game",
        año: 1980,
        imagen: "img/album8.jpg",
        spotify: "https://open.spotify.com/album/6l8tOdUItDC01Qmb91Lo8W?si=1enoLum5QxyG4P_8gf2mFQ&utm_source=whatsapp&sci=spotify%3Acard-config%3A3Wvvi4STZDP6hroIutVg2B"
    },
    {
        nombre: "Flash Gordon",
        año: 1980,
        imagen: "img/album9.jpeg",
        spotify: "https://open.spotify.com/album/0A6FoZnifVWADYmgBGlRgN?si=nQAtrnUlQpmdrjADZS2oJA&utm_source=whatsapp&sci=spotify%3Acard-config%3A0tQv5EVIAQcV4Qxbdn6t44"
    },
    {
        nombre: "Hot Space",
        año: 1982,
        imagen: "img/album10.webp",
        spotify: "https://open.spotify.com/album/4pFJdTvK6zNyWOO3W1hkGd?sci=spotify%3Acard-config%3A7PG84qybVNop6FgPh00vIY"
    },
    {
        nombre: "The Works",
        año: 1984,
        imagen: "img/album11.png",
        spotify: "https://open.spotify.com/album/6IXmSdbq5OmlR08vvcnHoC?sci=spotify%3Acard-config%3A3PSzZa8i7mHyfU1sFcpFJp"
    },
    {
        nombre: "A Kind of Magic",
        año: 1986,
        imagen: "img/album12.webp",
        spotify: "https://open.spotify.com/album/2DK4ui1ETQySlHxbmNIvq3?sci=spotify%3Acard-config%3A76ddbPrXCrWxAUEjGFBwHI"
    },
    {
        nombre: "The Miracle",
        año: 1989,
        imagen: "img/album13.webp",
        spotify: "https://open.spotify.com/album/4Ck0kT7cw6fXjFVBL3DODw?sci=spotify%3Acard-config%3A6Fe2faSe0vYF8PHgl8603h"
    },
    {
        nombre: "Innuendo",
        año: 1991,
        imagen: "img/album14.webp",
        spotify: "https://open.spotify.com/album/0CNfnxzURJtjzeyELCBfvj?sci=spotify%3Acard-config%3A5tf6otvpzSfDxUZO2Chm74"
    },
    {
        nombre: "Made in Heaven",
        año: 1995,
        imagen: "img/album15.webp",
        spotify: "https://open.spotify.com/album/6QvcoJ6nbY8ACDvogCliiw?sci=spotify%3Acard-config%3A1uwvfiCk3s3cMoK2uDdfgw"
    }
];

// Obtiene el contenedor de la línea de tiempo
const lineadetiempo = document.getElementById("lineadetiempo");


// Genera las tarjetas de los álbumes
for (let i = 0; i < albumes.length; i++) {

    lineadetiempo.innerHTML += `
    <article class="album">
        <a href="${albumes[i].spotify}" target="_blank" rel="noopener noreferrer">
            <img src="${albumes[i].imagen}" alt="Portada del álbum ${albumes[i].nombre}">
            <p class="año">${albumes[i].año}</p>
            <h3>${albumes[i].nombre}</h3>
        </a>
    </article>
`;
}


// Obtener los botones de desplazamiento
const anteriorAlbum = document.getElementById("anteriorAlbum");
const siguienteAlbum = document.getElementById("siguienteAlbum");


// Desplazarse hacia la izquierda
anteriorAlbum.addEventListener("click", function () {

    lineadetiempo.scrollBy({
        left: -500,
        behavior: "smooth"
    });

});


// Desplazarse hacia la derecha
siguienteAlbum.addEventListener("click", function () {

    lineadetiempo.scrollBy({
        left: 500,
        behavior: "smooth"
    });

});

