/* 4. checkout.js - FACTURACIÓN, ESTRUCTURAS DE CONTROL Y VENTANA FLOTANTE */

// Espera a que cargue el HTML antes de tocar elementos de la página
document.addEventListener("DOMContentLoaded", function () {
    // Solo corre este setup si estamos en la vista del carrito (Pagina14.html)
    if (document.getElementById("contenedor-carrito-pagina14")) {
        llenarSelectorCatalogo();
        renderizarPaginaCarrito();
    }
});
const IGV = 0.18;
// Rellena el <select> con los productos de la matriz para poder agregarlos rápido desde ahí
function llenarSelectorCatalogo() {
    const selectMat = document.getElementById("select-productos-matriz");
    // Si no existe el select en esta vista, salimos sin dar error
    if (!selectMat)
        return;

    // Recorremos cada fila [id, nombre, categoria, precio, stock] del catálogo
    CATALOGO_MATRIZ.forEach(function (fila) {
        const opt = document.createElement("option");
        opt.value = fila[0];
            opt.textContent = `${fila[0]} - ${fila[1]} (${fila[2]}) - S/. ${fila[3].toFixed(2)}`;
        selectMat.appendChild(opt);
    });
}

// Toma el producto elegido en el selector desplegable y lo manda al carrito
function agregarDesdeSelect() {
    const selectMat = document.getElementById("select-productos-matriz");
    if (selectMat) {
        agregarProducto(selectMat.value);
        // Refrescamos la tabla al instante para ver el cambio reflejado
        renderizarPaginaCarrito();
    }
}

// Dibuja las filas del carrito y calcula descuentos, IGV y el total a pagar
function renderizarPaginaCarrito() {
    const tbody = document.getElementById("tabla-carrito-body");
    const resumenBox = document.getElementById("resumen-financiero");
    if (!tbody || !resumenBox)
        return;

    // Limpiamos la tabla antes de volver a pintarla para no duplicar filas
    tbody.innerHTML = "";

    // Si no hay productos, mostramos un aviso amigable y dejamos el total en cero
    if (carrito.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:20px;">Tu carrito está vacío.</td></tr>`;
        resumenBox.innerHTML = "<p><strong>Total a Pagar:</strong> S/. 0.00</p>";
        return;
    }

    let subtotal = 0;
    let totalUnidades = 0;

    // Armamos una fila por cada producto guardado en el carrito
    carrito.forEach(function (prod, indice) {
        const sub = prod.precio * prod.cantidad;
        subtotal += sub;
        totalUnidades += prod.cantidad;

        tbody.innerHTML += `
            <tr>
                <td>${prod.id}</td>
                <td>${prod.nombre}</td>
                <td>${prod.categoria}</td>
                <td>S/. ${prod.precio.toFixed(2)}</td>
                <td>
                    <button type="button" onclick="cambiarCantidad(${indice}, -1)">-</button>
                    <strong style="margin:0 8px;">${prod.cantidad}</strong>
                    <button type="button" onclick="cambiarCantidad(${indice}, 1)">+</button>
                </td>
                <td>S/. ${sub.toFixed(2)}</td>
                <td><button type="button" class="btn-quitar" onclick="quitarItem(${indice})">Eliminar</button></td>
            </tr>
        `;
    });

    // Aplicamos descuento escalonado según el monto acumulado del pedido
    let porcentajeDescuento = 0;
    let textoDescuento = "0% (Compra menor a S/. 300)";

    if (subtotal >= 800) {
        porcentajeDescuento = 0.15;
        textoDescuento = "15% Descuento Mayorista";
    } else if (subtotal >= 300) {
        porcentajeDescuento = 0.10;
        textoDescuento = "10% Descuento por Volumen";
    }

    // Calculamos el descuento, la base imponible, el IGV y el importe final
    const montoDescuento = subtotal * porcentajeDescuento;
    const baseImponible = subtotal - montoDescuento;
    const igvCalculado = baseImponible * IGV;
    const totalFinal = baseImponible + igvCalculado;

    // Mostramos el desglose financiero en pantalla
    resumenBox.innerHTML = `
        <p><strong>Artículos totales:</strong> ${totalUnidades} unidades</p>
        <p><strong>Subtotal Bruto:</strong> S/. ${subtotal.toFixed(2)}</p>
        <p style="color:#059669;"><strong>Descuento (${textoDescuento}):</strong> - S/. ${montoDescuento.toFixed(2)}</p>
        <p><strong>IGV (18%):</strong> S/. ${igvCalculado.toFixed(2)}</p>
        <h3 style="color:#008CBA; font-size:1.4rem;">Total a Pagar: S/. ${totalFinal.toFixed(2)}</h3>
    `;
}

// Guía al cliente paso a paso para cerrar el pedido, sumar envío y mostrar la boleta
function finalizarCompraInteractiva() {
    // Evitamos continuar si el carrito no tiene nada
    if (carrito.length === 0) {
        alert("Agrega al menos un producto antes de procesar la compra.");
        return;
    }

    // Pedimos el nombre del cliente para llenar la boleta
    const cliente = prompt("Ingrese su Nombre y Apellido para emitir la boleta:");
    if (!cliente || cliente.trim() === "") {
        alert("Operación cancelada: debe ingresar su nombre.");
        return;
    }

    // Consultamos cómo quiere recibir su pedido
    const opcionEnvio = prompt("Seleccione método de entrega (1, 2 o 3):\n1. Recojo en Tienda (Gratis)\n2. Delivery Urbano (+ S/. 15.00)\n3. Envío Provincia (+ S/. 35.00)");

    let costoDelivery = 0;
    let metodoTexto = "";

    // Definimos tarifa y etiqueta según la opción elegida
    switch (opcionEnvio) {
        case "1":
            costoDelivery = 0;
            metodoTexto = "Recojo en Tienda";
            break;
        case "2":
            costoDelivery = 15;
            metodoTexto = "Delivery Urbano";
            break;
        case "3":
            costoDelivery = 35;
            metodoTexto = "Envío a Provincia";
            break;
        default:
            // Si escribe otra cosa, no cortamos el flujo: usamos recojo en tienda por defecto
            alert("Opción no válida. Se asignará Recojo en Tienda.");
            costoDelivery = 0;
            metodoTexto = "Recojo en Tienda";
            break;
    }

    // Sumamos el valor de todos los productos recorriendo el carrito con un while
    let k = 0;
    let sumaProductos = 0;
    while (k < carrito.length) {
        sumaProductos += carrito[k].precio * carrito[k].cantidad;
        k++;
    }

    const totalConEnvio = sumaProductos + costoDelivery;

    // Pedimos confirmación final antes de descontar stock y vaciar el carrito
    if (confirm(`Cliente: ${cliente}\nEntrega: ${metodoTexto}\nTotal: S/. ${totalConEnvio.toFixed(2)}\n\n¿Confirmar pedido?`)) {
        descontarStockPorCompra(carrito);

        // Abrimos la ventana flotante con el resumen de la boleta generada
        const modal = document.getElementById("modal-boleta");
        const detalleModal = document.getElementById("detalle-boleta-modal");
        if (modal && detalleModal) {
            detalleModal.innerHTML = `
                <p><strong>Cliente:</strong> ${cliente}</p>
                <p><strong>Modalidad:</strong> ${metodoTexto}</p>
                <p><strong>Envío:</strong> S/. ${costoDelivery.toFixed(2)}</p>
                <p><strong>Total Pagado:</strong> S/. ${totalConEnvio.toFixed(2)}</p>
                <p style="color:#059669; font-weight:bold;">¡Pedido registrado y stock actualizado!</p>
            `;
            modal.style.display = "flex";
        }

        // Limpiamos el carrito y actualizamos la vista tras completar la compra
        carrito = [];
        guardarCarrito();
        renderizarPaginaCarrito();
    }
}

// Oculta la ventana flotante de la boleta cuando el usuario la cierra
function cerrarModalBoleta() {
    const modal = document.getElementById("modal-boleta");
    if (modal)
        modal.style.display = "none";
}
