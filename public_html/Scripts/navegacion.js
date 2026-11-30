/* 2. navegacion.js - MENÚ RESPONSIVO, CONTADOR DOM Y PROPIEDADES DEL NAVEGADOR */

// Espera a que el HTML cargue por completo para inicializar menú, contador y diagnóstico
document.addEventListener("DOMContentLoaded", function () {
    activarMenuMovil();
    actualizarContadorNav();
    cargarDiagnosticoNavegador();
});

// Abre o cierra el menú en pantallas pequeñas al tocar el botón hamburguesa
function activarMenuMovil() {
    const btnMovil = document.getElementById("btn-hamburguesa");
    const listaMenu = document.getElementById("lista-menu");
    // Verificamos que existan en la página antes de escuchar el clic
    if (btnMovil && listaMenu) {
        btnMovil.addEventListener("click", function () {
            listaMenu.classList.toggle("mostrar-menu");
        });
    }
}

// Lee el carrito guardado y actualiza el numerito del ícono en la barra superior
function actualizarContadorNav() {
    const carritoGuardado = JSON.parse(localStorage.getItem("carritoHogarJardin")) || [];
    let total = 0;

    // Sumamos las cantidades de cada producto guardado en el carrito
    carritoGuardado.forEach(function (item) {
        total += item.cantidad;
    });

    const spanContador = document.getElementById("badge-carrito");
    if (spanContador) {
        spanContador.textContent = total;
    }
}

// Muestra datos de la URL, navegador, pantalla e historial en el panel de Pagina13.html
function cargarDiagnosticoNavegador() {
    const panel = document.getElementById("panel-navegacion");
    // Si esta página no tiene ese panel, salimos sin hacer nada
    if (!panel) return;

    // Inyectamos en el DOM los valores actuales que reporta el navegador
    panel.innerHTML = `
        <p><strong>URL Actual (location.href):</strong> ${window.location.href}</p>
        <p><strong>Protocolo (location.protocol):</strong> ${window.location.protocol}</p>
        <p><strong>Navegador (navigator.userAgent):</strong> ${navigator.userAgent}</p>
        <p><strong>Idioma (navigator.language):</strong> ${navigator.language}</p>
        <p><strong>Estado de Red (navigator.onLine):</strong> ${navigator.onLine ? "Conectado" : "Sin conexión"}</p>
        <p><strong>Pantalla (screen):</strong> ${screen.width} x ${screen.height} px</p>
        <p><strong>Historial (history.length):</strong> ${history.length} páginas visitadas</p>
    `;
}