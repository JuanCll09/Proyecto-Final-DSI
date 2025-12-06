const listaPosts = document.getElementById('lista-posts');
const btnAnterior = document.getElementById('btn-anterior');
const btnSiguiente = document.getElementById('btn-siguiente');

// Variables para controlar la paginación
let paginaActual = 1;
const postsPorPagina = 20;
let todosLosDatos = []; // Aquí se guardan los 100 posts

if (listaPosts) {
    cargarDatosIniciales();

    btnSiguiente.addEventListener('click', () => {
        // Solo avanza si no estamos en la última página 
        if (paginaActual < 5) {
            paginaActual++;
            mostrarPostsEnPantalla();
        }
    });

    btnAnterior.addEventListener('click', () => {
        // Solo retrocede si no estamos en la página 1
        if (paginaActual > 1) {
            paginaActual--;
            mostrarPostsEnPantalla();
        }
    });
}

function cargarDatosIniciales() {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(respuesta => respuesta.json())
        .then(datos => {
            // Guardamos los datos en la variable "datos"
            todosLosDatos = datos;
            mostrarPostsEnPantalla();
        })
        .catch(error => console.error('Error:', error));
}

function mostrarPostsEnPantalla() {
    // Limpiar la lista actual (borrar los 10 anteriores)
    listaPosts.innerHTML = '';

    // Calcular qué posts tocan 
    const inicio = (paginaActual - 1) * postsPorPagina;
    const fin = inicio + postsPorPagina;
    
    const postsParaMostrar = todosLosDatos.slice(inicio, fin);

    postsParaMostrar.forEach(post => {
        const item = document.createElement('li');
        item.innerHTML = `
            <span style="font-weight:bold; margin-right:10px;">${post.id}-.</span>
            <a href="detalle.html?id=${post.id}">${post.title}</a>
        `;
        listaPosts.appendChild(item);
    });
    
    // Desactivar botón "Anterior" si estamos en la página 1
    btnAnterior.disabled = (paginaActual === 1);
    // Desactivar "Siguiente" si llegamos al final
    btnSiguiente.disabled = (paginaActual === 5);
}

// Buscamos si existe el contenedor de detalle (solo existe en detalle.html)
const contenedorDetalle = document.getElementById('post-container');

if (contenedorDetalle) {
    // Averiguar qué ID de post queremos ver (leyendo la URL)
    const params = new URLSearchParams(window.location.search);
    const idDelPost = params.get('id');

    if (idDelPost) {
        cargarUnPost(idDelPost);
        cargarComentarios(idDelPost);
    } else {
        console.error("No se encontró ningún ID en la URL");
    }
}

function cargarUnPost(id) {
    // Pedimos un solo post usando ${id} para cambiar el número de la URL
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(respuesta => respuesta.json())
        .then(post => {
            // Rellenamos los datos
            document.getElementById('post-title').textContent = post.title;
            document.getElementById('post-body').textContent = post.body;
        });
}

function cargarComentarios(id) {
    // Pedimos comentarios de ese post
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
        .then(respuesta => respuesta.json())
        .then(comentarios => {
            const listaComentarios = document.getElementById('lista-comentarios');
            
            comentarios.forEach(comentario => {
                const item = document.createElement('li');
                // Mostramos el correo y el cuerpo del comentario
                item.innerHTML = `
                    <strong>${comentario.email}</strong>  
                    <p>${comentario.body}</p>
                `;
                listaComentarios.appendChild(item);
            });
        });
}