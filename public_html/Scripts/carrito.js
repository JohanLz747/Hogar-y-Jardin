/* 3. carrito.js - AGREGAR, QUITAR Y PERSISTIR PRODUCTOS DEL CARRITO */

// Recuperamos el carrito guardado en el navegador; si aún no existe, arrancamos con una lista vacía
let carrito = JSON.parse(localStorage.getItem("carritoHogarJardin")) || [];

// Guarda el carrito en localStorage y refresca el numerito del ícono superior
function guardarCarrito() {
    localStorage.setItem("carritoHogarJardin", JSON.stringify(carrito));
    actualizarContadorNav();
}

// Suma todas las unidades del carrito y actualiza el contador visible en el menú
function actualizarContadorNav() {
    let totalItems = 0;
    for (let i = 0; i < carrito.length; i++) {
        totalItems += carrito[i].cantidad;
    }
    const badge = document.getElementById("badge-carrito");
    if (badge) {
        badge.textContent = totalItems;
    }
}

// Busca el producto por su ID, valida stock y lo agrega o suma en el carrito
function agregarProducto(idProd) {
    let encontrado = null;

    // Buscamos la fila correspondiente en la matriz bidimensional del catálogo
    for (let i = 0; i < CATALOGO_MATRIZ.length; i++) {
        if (CATALOGO_MATRIZ[i][0] === idProd) {
            encontrado = CATALOGO_MATRIZ[i];
            break;
        }
    }

    // Si no existe ese ID ni en la matriz ni en el gestor POO, avisamos y salimos
    const objProd = typeof gestorCatalogo !== "undefined" ? gestorCatalogo.buscarPorId(idProd) : null;
    if (encontrado === null && !objProd) {
        alert("Producto no encontrado en el catálogo.");
        return;
    }

    // Priorizamos el objeto de la clase Producto si está disponible y usamos la matriz como respaldo
    const nombre = objProd ? objProd.nombre : encontrado[1];
    const categoria = objProd ? objProd.categoria : encontrado[2];
    const precio = objProd ? objProd.precio : encontrado[3];
    const stock = objProd ? objProd.stock : encontrado[4];

    let existe = false;
    // Revisamos si el producto ya estaba en el carrito para sumar cantidad o avisar límite de stock
    for (let j = 0; j < carrito.length; j++) {
        if (carrito[j].id === idProd) {
            if (carrito[j].cantidad < stock) {
                carrito[j].cantidad++;
                alert("Se sumó +1 unidad de '" + nombre + "' al carrito.");
            } else {
                alert("Has alcanzado el stock máximo disponible (" + stock + " unidades).");
            }
            existe = true;
            break;
        }
    }

    // Si es un producto nuevo en el carrito, lo registramos con cantidad 1
    if (!existe) {
        carrito.push({
            id: idProd,
            nombre: nombre,
            categoria: categoria,
            precio: precio,
            cantidad: 1
        });
        alert("¡Añadido al carrito!\n" + nombre + " - S/. " + precio.toFixed(2));
    }

    guardarCarrito();
}

// Suma o resta unidades de un producto; si llega a cero o menos, lo quita de la lista
function cambiarCantidad(indice, delta) {
    carrito[indice].cantidad += delta;
    if (carrito[indice].cantidad <= 0) {
        carrito.splice(indice, 1);
    }
    guardarCarrito();
    if (typeof renderizarPaginaCarrito === "function") {
        renderizarPaginaCarrito();
    }
}

// Elimina un artículo puntual del carrito previa confirmación del usuario
function quitarItem(indice) {
    if (confirm("¿Deseas eliminar este artículo de tu lista?")) {
        carrito.splice(indice, 1);
        guardarCarrito();
        if (typeof renderizarPaginaCarrito === "function") {
            renderizarPaginaCarrito();
        }
    }
}

// Vacía por completo el carrito si tiene productos y el usuario confirma la acción
function vaciarTodoElCarrito() {
    if (carrito.length === 0) {
        alert("El carrito ya se encuentra vacío.");
        return;
    }
    if (confirm("¿Estás seguro de vaciar todo el carrito?")) {
        carrito = [];
        guardarCarrito();
        if (typeof renderizarPaginaCarrito === "function") {
            renderizarPaginaCarrito();
        }
    }
}

// Al cargar cualquier página, sincroniza el contador y dibuja la tabla si estamos en el carrito
document.addEventListener("DOMContentLoaded", function() {
    actualizarContadorNav();
    // Si estamos en la página del carrito (Pagina14.html), renderizamos la tabla
    if (typeof renderizarPaginaCarrito === "function") {
        renderizarPaginaCarrito();
    }
});