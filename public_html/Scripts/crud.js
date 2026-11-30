// Guarda el ID del producto que se está editando; si es null, el formulario inserta uno nuevo
let modoEdicionId = null;

// Muestra un mensaje de aviso en pantalla (en verde si salió bien o en rojo si hubo error)
function setMensajePOO(texto, esError = false) {
    const el = document.getElementById("poo-mensaje-estado");
    if (!el) return;
    el.textContent = texto;
    el.style.color = esError ? "#e11d48" : "#047857";
}

// Dibuja la tabla de productos usando los objetos de gestorCatalogo y sus métodos de cálculo
function renderizarTablaPOO(lista = gestorCatalogo.mostrarTodos()) {
    const tbody = document.getElementById("tbody-productos-poo");
    if (!tbody) return;

    // Limpiamos el cuerpo de la tabla antes de pintar las filas actuales
    tbody.innerHTML = "";
    if (!lista || lista.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;">No hay productos para mostrar.</td></tr>`;
        return;
    }

    // Por cada objeto Producto creamos una fila con su precio, IGV y valor total en stock
    lista.forEach(prod => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${prod.id}</td>
            <td>${prod.nombre}</td>
            <td>${prod.categoria}</td>
            <td>S/. ${prod.precio.toFixed(2)}</td>
            <td>S/. ${prod.calcularConIGV().toFixed(2)}</td>
            <td>${prod.stock}</td>
            <td>S/. ${prod.calcularSubtotal(prod.stock).toFixed(2)}</td>
            <td>
                <button type="button" class="btn-accion-editar" onclick="prepararEdicionPOO('${prod.id}')">Editar</button>
                <button type="button" class="btn-accion-eliminar" onclick="ejecutarEliminarPOO('${prod.id}')">Eliminar</button>
            </td>
        `;
        tbody.appendChild(fila);
    });
}

// Restablece filtros y muestra el catálogo completo otra vez
function ejecutarMostrarTodosPOO() {
    document.getElementById("poo-buscar-input").value = "";
    document.getElementById("poo-orden-select").value = "";
    renderizarTablaPOO(gestorCatalogo.mostrarTodos());
    setMensajePOO("Mostrando todos los productos del catálogo.");
}

// Filtra los productos según lo que el usuario escriba en la barra de búsqueda
function ejecutarBusquedaPOO() {
    const termino = document.getElementById("poo-buscar-input").value;
    const resultados = gestorCatalogo.buscar(termino);
    renderizarTablaPOO(resultados);
    setMensajePOO(`Resultados encontrados: ${resultados.length}`);
}

// Ordena los productos según el criterio elegido en el selector
function ejecutarOrdenamientoPOO() {
    const criterio = document.getElementById("poo-orden-select").value;
    if (!criterio) return;
    const ordenados = gestorCatalogo.ordenar(criterio);
    renderizarTablaPOO(ordenados);
    setMensajePOO("Catálogo ordenado correctamente.");
}

// Decide si debe actualizar un producto existente o registrar uno nuevo al enviar el formulario
function guardarProductoPOO(event) {
    // Evitamos que el formulario recargue la página al enviarse
    event.preventDefault();

    // Leemos y limpiamos los valores ingresados por el usuario
    const id = document.getElementById("poo-id").value.trim().toUpperCase();
    const nombre = document.getElementById("poo-nombre").value.trim();
    const categoria = document.getElementById("poo-categoria").value.trim();
    const precio = parseFloat(document.getElementById("poo-precio").value);
    const stock = parseInt(document.getElementById("poo-stock").value, 10);

    // Si hay un producto seleccionado para editar, actualizamos sus datos
    if (modoEdicionId) {
        const resEdit = gestorCatalogo.editar(modoEdicionId, { nombre, categoria, precio, stock });
        setMensajePOO(resEdit.mensaje, !resEdit.ok);
        if (resEdit.ok) {
            limpiarFormularioPOO();
            renderizarTablaPOO();
        }
        return;
    }

    // Si no estamos editando, insertamos el producto nuevo en el catálogo
    const resIns = gestorCatalogo.insertar(id, nombre, categoria, precio, stock);
    setMensajePOO(resIns.mensaje, !resIns.ok);
    if (resIns.ok) {
        limpiarFormularioPOO();
        renderizarTablaPOO();
    }
}

// Carga los datos del producto elegido en el formulario y bloquea el ID para evitar duplicados
function prepararEdicionPOO(id) {
    const prod = gestorCatalogo.buscarPorId(id);
    if (!prod) return;

    modoEdicionId = prod.id;
    document.getElementById("poo-id").value = prod.id;
    document.getElementById("poo-id").disabled = true;
    document.getElementById("poo-nombre").value = prod.nombre;
    document.getElementById("poo-categoria").value = prod.categoria;
    document.getElementById("poo-precio").value = prod.precio;
    document.getElementById("poo-stock").value = prod.stock;
    document.getElementById("btn-guardar-poo").textContent = "Guardar Cambios";
    setMensajePOO(`Editando producto ${prod.id}...`);
}

// Vuelve el formulario a su estado inicial listo para insertar un nuevo producto
function limpiarFormularioPOO() {
    modoEdicionId = null;
    const form = document.getElementById("form-producto-poo");
    if (form) form.reset();
    const inputId = document.getElementById("poo-id");
    if (inputId) inputId.disabled = false;
    const btnGuardar = document.getElementById("btn-guardar-poo");
    if (btnGuardar) btnGuardar.textContent = "Insertar Producto";
}

// Pide confirmación y elimina el producto seleccionado si el usuario acepta
function ejecutarEliminarPOO(id) {
    if (!confirm(`¿Deseas eliminar el producto ${id}?`)) return;
    const resDel = gestorCatalogo.eliminar(id);
    setMensajePOO(resDel.mensaje, !resDel.ok);
    renderizarTablaPOO();
}

// Al cargar la página, dibuja la tabla automáticamente si existe en la vista actual
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("tbody-productos-poo")) {
        renderizarTablaPOO();
    }
});