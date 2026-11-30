document.addEventListener("DOMContentLoaded", function () {
    // 1. GESTIÓN DEL REGISTRO (Página 13)
    const formRegistro = document.getElementById("form-registro");
    if (formRegistro) {
        formRegistro.addEventListener("submit", function (e) {
            e.preventDefault();
            
            const nombre = document.getElementById("reg-nombre").value.trim();
            const email = document.getElementById("reg-email").value.trim();
            const password = document.getElementById("reg-password").value.trim();

            // Estructura de decisión simple y operador lógico
            if (!nombre || !email || !password) {
                alert("⚠️ Por favor, completa todos los campos del registro.");
                return;
            }

            // Obtener usuarios existentes o inicializar arreglo vacío
            let listaUsuarios = JSON.parse(localStorage.getItem("usuariosHogarJardin")) || [];

            // Estructura repetitiva (FOR) para verificar si el correo ya está registrado
            let usuarioExiste = false;
            for (let i = 0; i < listaUsuarios.length; i++) {
                if (listaUsuarios[i].email === email) {
                    usuarioExiste = true;
                    break;
                }
            }

            if (usuarioExiste) {
                alert("❌ Este correo electrónico ya se encuentra registrado.");
                return;
            }

            // Registrar nuevo usuario (Arreglo / Objeto)
            const nuevoUsuario = { nombre, email, password };
            listaUsuarios.push(nuevoUsuario);
            localStorage.setItem("usuariosHogarJardin", JSON.stringify(listaUsuarios));

            alert("✅ ¡Cuenta creada con éxito! Ahora puedes iniciar sesión.");
            window.location.href = "Pagina12.html";
        });
    }

    // 2. GESTIÓN DEL INICIO DE SESIÓN (Página 12)
    const formLogin = document.getElementById("form-login");
    if (formLogin) {
        formLogin.addEventListener("submit", function (e) {
            e.preventDefault();

            const email = document.getElementById("login-email").value.trim();
            const password = document.getElementById("login-password").value.trim();

            let listaUsuarios = JSON.parse(localStorage.getItem("usuariosHogarJardin")) || [];

            // Buscar usuario con estructura repetitiva o find
            let usuarioEncontrado = null;
            for (let i = 0; i < listaUsuarios.length; i++) {
                if (listaUsuarios[i].email === email && listaUsuarios[i].password === password) {
                    usuarioEncontrado = listaUsuarios[i];
                    break;
                }
            }

            // Estructuras de decisión anidadas / dobles
            if (usuarioEncontrado) {
                localStorage.setItem("usuarioLogueado", JSON.stringify(usuarioEncontrado));
                alert(`👋 ¡Bienvenido de nuevo, ${usuarioEncontrado.nombre}!`);
                window.location.href = "Pagina01.html";
            } else {
                alert("❌ Credenciales incorrectas. Verifique su correo y contraseña.");
            }
        });
    }

    // 3. ACTUALIZAR ESTADO EN EL MENÚ (Navbar en todas las páginas)
    const navUsuarioEstado = document.getElementById("nav-usuario-estado");
    const usuarioActivo = JSON.parse(localStorage.getItem("usuarioLogueado"));

    if (navUsuarioEstado && usuarioActivo) {
        // Manipulación del DOM para reflejar la sesión activa
        navUsuarioEstado.innerHTML = `👤 Hola, ${usuarioActivo.nombre} ▾`;
        
        // Agregar submenú con opción de Cerrar Sesión
        const parentLi = navUsuarioEstado.parentElement;
        let submenu = parentLi.querySelector(".submenu");
        if (submenu) {
            submenu.innerHTML = `
                <li><a href="Pagina14.html">Mi Carrito</a></li>
                <li><a href="#" id="btn-cerrar-sesion" style="color: #e11d48; font-weight: bold;">Cerrar Sesión</a></li>
            `;

            // Evento para cerrar sesión
            document.getElementById("btn-cerrar-sesion").addEventListener("click", function (e) {
                e.preventDefault();
                localStorage.removeItem("usuarioLogueado");
                alert("🔒 Sesión cerrada correctamente.");
                window.location.href = "Pagina01.html";
            });
        }
    }
});