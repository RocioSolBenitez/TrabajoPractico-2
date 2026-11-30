# TrabajoPractico-2 - Informática General 2026
Cátedra: Valeria Drelichman, Pedro Paleo, Leonardo Nadel, Norma Morales
Artes Multimediales - Universidad Nacional de las Artes

## Integrantes

- Celeste Barros
- Rocio Benitez 
- Desireé Figueroa Quevedo

## Descripción del proyecto - Queen - Sitio web no oficial

Este proyecto consiste en el desarrollo de un sitio web no oficial dedicado a Queen, una de las bandas más reconocidas de la historia del rock.

El objetivo es crear un espacio donde los usuarios puedan conocer más sobre la historia de la banda, sus integrantes, su música, sus conciertos y sus colaboraciones con otros artistas.

El sitio fue realizado como parte del Trabajo Práctico 2 de la materia Informática General.

## Secciones del sitio

El sitio está organizado en diferentes páginas para facilitar la navegación y distribuir la información:

- **Inicio:** presentación del sitio y de la banda.
- **Biografía:** información sobre Queen y sus integrantes.
- **Inicios:** los comienzos de la banda y su formación.
- **Discografía:** álbumes y canciones más importantes.
- **Videoclips:** selección de videos musicales.
- **Conciertos:** presentaciones en vivo y momentos destacados.
- **Colaboraciones:** trabajos realizados junto a otros artistas.
- **Contacto:** formulario para que los visitantes puedan enviar un mensaje.
- **Créditos:** información sobre las personas que realizaron el proyecto y los recursos utilizados.

## Tecnologías utilizadas

Para desarrollar el sitio utilizamos:

- HTML5 para la estructura y organización del contenido.
- CSS para los estilos y el diseño visual.
- Utilizamos Bootstrap 5 como CSS Framework para facilitar el diseño responsive y  especialmente la barra de navegación y los menús desplegables. También complementamos Bootstrap con una hoja de estilos CSS propia para personalizar la apariencia visual del sitio
- JavaScript para agregar interactividad.
- Librería JavaScript: utilizamos JavaScript nativo para desarrollar las funcionalidades propias del sitio. También incorporamos el JavaScript Bundle de Bootstrap 5 para permitir el funcionamiento de componentes interactivos, como los menús desplegables.

## Funcionalidades

El sitio cuenta con las siguientes funcionalidades:

- Menú de navegación para recorrer las diferentes páginas.
- Diseño adaptable a computadoras, tablets y celulares.
- **Galería interactiva:** cuenta con 24 fotografías de Queen organizadas en tres categorías: banda, escenario y retratos. Permite filtrar las imágenes según la categoría seleccionada, visualizar el año de cada fotografía y desplazarse horizontalmente mediante botones.
- **Línea de tiempo interactiva de la discografía:** presenta 15 álbumes de Queen organizados cronológicamente. Cada tarjeta muestra la portada, el nombre y el año de publicación del álbum, y permite acceder directamente a Spotify. También incluye botones para desplazarse horizontalmente.
- **Formulario de contacto:** permite enviar mensajes y utiliza JavaScript para validar los campos obligatorios, el formato del correo electrónico y la extensión de los textos, mostrando errores cuando es necesario.


## Organización de archivos

El proyecto está organizado de la siguiente manera:

- `index.html`: página principal.
- Archivos HTML: páginas correspondientes a las distintas secciones.
- `css/estilos.css`: hoja de estilos principal.
- `js/`: archivos JavaScript utilizados en el sitio.
- `img/`: imágenes utilizadas en las páginas.


## Desarollo tecnico 

El proyecto se dividió en distintas páginas HTML según cada sección y se separaron los archivos en css/, js/ e img/ para mantener ordenado el código y los recursos.

**Las funcionalidades principales implementadas son:**

- Menú de navegación para recorrer las diferentes páginas y diseño adaptable a computadoras, tablets y celulares 

- Galería interactiva con 24 fotografías de Queen en tres categorías (banda, escenario y retratos), con filtrado por categoría, visualización del año de cada fotografía y desplazamiento horizontal mediante botones

- Línea de tiempo interactiva de la discografía con 15 álbumes ordenados cronológicamente, mostrando portada, nombre y año de publicación, acceso directo a Spotify y botones de desplazamiento horizontal

- Formulario de contacto con validación en JavaScript de campos obligatorios, formato de correo electrónico y extensión de los textos, mostrando errores cuando corresponde

- Organización del código: Para la galería y la discografía utilizamos arreglos de objetos en JavaScript para almacenar la información de las fotografías y los álbumes. Esto permitió generar las tarjetas dinámicamente mediante ciclos, evitando repetir manualmente la estructura HTML de cada elemento. Además, separamos las funcionalidades en archivos JavaScript independientes: `galeria.js`, `discografia.js` y `contacto.js`, para mantener el código organizado y facilitar su modificación.

## Dificultades técnicas y soluciones adoptadas

- Ajuste del desplazamiento horizontal mediante botones y del comportamiento visual en distintos tamaños de pantalla: las imagenes no se mostraban de manera optima cuando se trasladaban a pantallas mas pequeñas, lo cual fue solucionado adaptando el css

- Organización de la galería y la discografía: debido a la cantidad de elementos que debían mostrarse, se decidió utilizar arreglos de objetos en JavaScript para almacenar la información y generar las tarjetas dinámicamente, evitando repetir código HTML.

- Adaptación responsive: se incorporaron reglas CSS mediante media queries para modificar la distribución y el tamaño de los elementos según las dimensiones de la pantalla.
 

## Pruebas realizadas

- Navegación: se revisó el menú y los enlaces entre páginas para comprobar que todas las secciones abrieran correctamente

- Formulario de contacto: se probaron envíos con campos obligatorios vacíos, correos inválidos y textos cortos o largos para verificar que se mostraran los errores correspondientes

- Galería y discografía: se probaron los filtros por categoría (banda, escenario y retratos), la visualización del año de las fotos, el recorrido de los 15 álbumes, los enlaces a Spotify y el desplazamiento horizontal con botones

- Funcionalidades adicionales:

## Revisión en diferentes tamaños de pantalla

- Se probó el sitio en computadoras, y celulares para verificar la adaptación del diseño y el comportamiento de las secciones, agrandando y achicando el tamaño de la ventana

## Mejoras implementadas a partir de las pruebas

- Ajustes en los tamaños y la distribución de las imágenes para mejorar su visualización.
- Modificaciones en los estilos responsive para adaptar el sitio a diferentes resoluciones.
- Ajustes en el desplazamiento horizontal de la galería y la discografía.
- Revisión del funcionamiento de los enlaces y los componentes de navegación.

## Mejoras para implementar a futuro

- Optimizar el peso y formato de las imágenes en img/ para mejorar los tiempos de carga

- Mejorar la accesibilidad (textos alternativos en imágenes, contraste y navegación)

- Sumar nuevas funcionalidades interactivas en las secciones del sitio

## Declaración crítica del uso de Inteligencia Artificial
-Los aportes obtenidos fueron revisados y adaptados según las necesidades del sitio antes de incorporarlos. Algunas respuestas requirieron modificaciones porque no siempre se ajustaban a la estructura del proyecto o no funcionaban como se esperaba.- 

**Durante el desarrollo del trabajo práctico se utilizaron herramientas de Inteligencia Artificial tales como Claude, Gemini y ChatGPT para:**

- **Resolución de errores:** consultar posibles soluciones a problemas relacionados con los estilos relacionados a la adaptación responsive y el funcionamiento de JavaScript.
- **Revisión del código:** recibir sugerencias para mejorar la organización y el funcionamiento de algunas partes del proyecto, sucedio que, por ejemplo, en el codigo habia etiquetas semanticas sin cerrar.
- **Detectar y localizar errores facilmente**: en repetidas ocaciones se han borrado lineas de codigo dejando accidentalmente corchetes sin cerrar que hacian que el codigo deje de funcionar.


Verificamos las soluciones en el navegador y realizó los ajustes necesarios. Las herramientas de Inteligencia Artificial fueron utilizadas como apoyo y no reemplazaron la revisión ni las decisiones técnicas de los integrantes.

Tambien se usaron estas herramientas como apoyo en la búsqueda de información. Sin embargo, no todas las respuestas obtenidas fueron incorporadas, ya que fue necesario descartar algunas opciones por presentar información incorrecta o inventada.

Por ejemplo, al solicitar citas textuales de los integrantes de Queen, la herramienta proporcionó frases atribuidas a ellos que no eran verificables, que no correspondían a citas textuales o que directamente parecían haber sido inventadas. Por este motivo, se decidió no utilizar dichas respuestas y recurrir a otras fuentes para corroborar la información.

El uso de la inteligencia artificial estuvo sujeto a un criterio de selección, revisión y verificación, priorizando la precisión y la confiabilidad de los contenidos utilizados en el trabajo.

También recurrimos a estas herramientas para organizar el trabajo practico. Esto nos ayudo a ordenar las actividades y tener una mejor idea de cómo avanzar con el proyecto.
