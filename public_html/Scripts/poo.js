
class Producto {
    constructor(id, nombre, categoria, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.categoria = categoria;
        this.precio = Number(precio);
        this.stock = Number(stock);
    }

    // Operación/cálculo en objeto: subtotal por cantidad
    calcularSubtotal(cantidad = 1) {
        return +(this.precio * Number(cantidad)).toFixed(2);
    }

    // Operación/cálculo en objeto: precio con IGV (18%)
    calcularConIGV(tasaIgv = 0.18) {
        return +(this.precio * (1 + tasaIgv)).toFixed(2);
    }
}

class GestorCatalogoPOO {
    constructor(matrizOrigen = []) {
        // Arreglo bidimensional (matriz): [id, nombre, categoria, precio, stock]
        this.matriz = matrizOrigen;
        // Arreglo unidimensional de objetos Producto
        this.productos = this.matriz.map(
            fila => new Producto(fila[0], fila[1], fila[2], fila[3], fila[4])
        );
    }

    // 1. MOSTRAR (devuelve arreglo unidimensional de objetos o arreglo de categorías único)
    mostrarTodos() {
        return this.productos;
    }

    obtenerCategoriasUnicas() {
        const categorias = [];
        for (let i = 0; i < this.productos.length; i++) {
            const cat = this.productos[i].categoria;
            if (!categorias.includes(cat)) {
                categorias.push(cat);
            }
        }
        return categorias;
    }

    // 2. INSERTAR (agrega a la matriz 2D y al vector de objetos)
    insertar(id, nombre, categoria, precio, stock) {
        const idLimpio = String(id).trim().toUpperCase();
        if (this.buscarPorId(idLimpio)) {
            return { ok: false, mensaje: "Ya existe un producto con el ID " + idLimpio };
        }
        const fila = [idLimpio, String(nombre).trim(), String(categoria).trim(), Number(precio), Number(stock)];
        this.matriz.push(fila);
        const nuevoObj = new Producto(fila[0], fila[1], fila[2], fila[3], fila[4]);
        this.productos.push(nuevoObj);
        return { ok: true, mensaje: "Producto insertado correctamente.", producto: nuevoObj };
    }

    // 3. BUSCAR (por ID exacto o por texto en nombre/categoría/ID)
    buscarPorId(id) {
        for (let i = 0; i < this.productos.length; i++) {
            if (this.productos[i].id === id) {
                return this.productos[i];
            }
        }
        return null;
    }

    buscar(termino) {
        const q = String(termino || "").trim().toLowerCase();
        if (!q) return this.productos;
        return this.productos.filter(
            p =>
                p.id.toLowerCase().includes(q) ||
                p.nombre.toLowerCase().includes(q) ||
                p.categoria.toLowerCase().includes(q)
        );
    }

    // 4. EDITAR (actualiza precio, stock o nombre y sincroniza matriz 2D)
    editar(id, datosActualizados) {
        const obj = this.buscarPorId(id);
        if (!obj) {
            return { ok: false, mensaje: "Producto no encontrado para editar." };
        }

        if (datosActualizados.nombre !== undefined && String(datosActualizados.nombre).trim() !== "") {
            obj.nombre = String(datosActualizados.nombre).trim();
        }
        if (datosActualizados.categoria !== undefined && String(datosActualizados.categoria).trim() !== "") {
            obj.categoria = String(datosActualizados.categoria).trim();
        }
        if (datosActualizados.precio !== undefined && !isNaN(Number(datosActualizados.precio))) {
            obj.precio = Number(datosActualizados.precio);
        }
        if (datosActualizados.stock !== undefined && !isNaN(Number(datosActualizados.stock))) {
            obj.stock = Number(datosActualizados.stock);
        }

        for (let i = 0; i < this.matriz.length; i++) {
            if (this.matriz[i][0] === id) {
                this.matriz[i][1] = obj.nombre;
                this.matriz[i][2] = obj.categoria;
                this.matriz[i][3] = obj.precio;
                this.matriz[i][4] = obj.stock;
                break;
            }
        }

        return { ok: true, mensaje: "Producto actualizado correctamente.", producto: obj };
    }

    // 5. ELIMINAR (quita del vector de objetos y de la matriz 2D)
    eliminar(id) {
        const indiceObj = this.productos.findIndex(p => p.id === id);
        if (indiceObj === -1) {
            return { ok: false, mensaje: "No se encontró el producto a eliminar." };
        }
        this.productos.splice(indiceObj, 1);

        const indiceMat = this.matriz.findIndex(fila => fila[0] === id);
        if (indiceMat !== -1) {
            this.matriz.splice(indiceMat, 1);
        }

        return { ok: true, mensaje: "Producto eliminado del catálogo." };
    }

    // 6. ORDENAR (por precio asc/desc, stock o nombre)
    ordenar(criterio = "precio-asc") {
        const copia = this.productos.slice();
        switch (criterio) {
            case "precio-asc":
                copia.sort((a, b) => a.precio - b.precio);
                break;
            case "precio-desc":
                copia.sort((a, b) => b.precio - a.precio);
                break;
            case "stock-desc":
                copia.sort((a, b) => b.stock - a.stock);
                break;
            case "nombre-asc":
            default:
                copia.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
                break;
        }
        return copia;
    }

    // Cálculo agregado sobre el vector de objetos
    calcularValorTotalStock() {
        let suma = 0;
        for (let i = 0; i < this.productos.length; i++) {
            suma += this.productos[i].calcularSubtotal(this.productos[i].stock);
        }
        return +suma.toFixed(2);
    }
}

// Instancia global inicializada desde CATALOGO_MATRIZ (definido en datos.js)
const gestorCatalogo = new GestorCatalogoPOO(
    typeof CATALOGO_MATRIZ !== "undefined" ? CATALOGO_MATRIZ : []
);
//Descontar stock
function descontarStockPorCompra(itemsVendidos) {
    if (!Array.isArray(itemsVendidos) || itemsVendidos.length === 0) return;

    itemsVendidos.forEach(item => {
        const cantidadVendida = Number(item.cantidad) || 0;
        if (cantidadVendida <= 0) return;

        // 1. Actualizar instancia POO si existe
        if (typeof gestorCatalogo !== "undefined" && gestorCatalogo) {
            const prodObj = gestorCatalogo.buscarPorId(item.id);
            if (prodObj) {
                const nuevoStock = Math.max(0, prodObj.stock - cantidadVendida);
                gestorCatalogo.editar(item.id, { stock: nuevoStock });
            }
        }

        // 2. Actualizar matriz bidimensional CATALOGO_MATRIZ si existe
        if (typeof CATALOGO_MATRIZ !== "undefined" && Array.isArray(CATALOGO_MATRIZ)) {
            for (let i = 0; i < CATALOGO_MATRIZ.length; i++) {
                if (CATALOGO_MATRIZ[i][0] === item.id) {
                    const stockActual = Number(CATALOGO_MATRIZ[i][4]) || 0;
                    CATALOGO_MATRIZ[i][4] = Math.max(0, stockActual - cantidadVendida);
                    break;
                }
            }
        }
    });

    // Refrescar la tabla POO si está presente en la página
    if (typeof renderizarTablaPOO === "function" && document.getElementById("tbody-productos-poo")) {
        renderizarTablaPOO();
    }
}