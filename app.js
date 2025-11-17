// ---  CONFIGURACIÓN INICIAL ---
document.addEventListener('DOMContentLoaded', () => {

    // --- LEEMOS LA SESIÓN ACTIVA ---
    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'));
    const nombreEmpleado = sesion.usuario.charAt(0).toUpperCase() + sesion.usuario.slice(1);

    // ---  FUNCIÓN DE LOCAL STORAGE ---
    function getDB() {
        return JSON.parse(localStorage.getItem('dbFinanciamiento'));
    }
    function saveDB(db) {
        localStorage.setItem('dbFinanciamiento', JSON.stringify(db));
    }

    // --- SELECCIÓN DE ELEMENTOS DEL HTML ---
    const mainContent = document.getElementById('main-content');
    const spanWelcome = document.getElementById('welcome-user');
    const btnLogout = document.getElementById('btn-logout');

    // Botones de navegación
    const navInicio = document.getElementById('nav-inicio'); 
    const navEvaluar = document.getElementById('nav-evaluar'); 
    const navConsultar = document.getElementById('nav-consultar');
    const navListar = document.getElementById('nav-listar');
    const navAlta = document.getElementById('nav-alta');

    // --- LÓGICA DE NEGOCIO  ---
    // (La función 'verificarFinanciamiento')
    function verificarFinanciamiento(nombreCliente, monto) {
        const db = getDB();
        if (!db) return "Error: La base de datos no está inicializada.";
        const cliente = db.usuarios.find(u => u.nombre === nombreCliente.toLowerCase());
        if (!cliente) return "Cliente no registrado";
        if (isNaN(monto) || monto <= 0) return "Por favor, ingresa un monto válido.";
        const sueldoAdecuado = cliente.sueldo >= 3500;
        const scoreAdecuado = (cliente.score === 'bueno' || cliente.score === 'regular');
        const tipoAdecuado = ['sedan', 'suv', 'camioneta'].includes(cliente.tipoVehiculo);
        const usoAdecuado = cliente.uso === 'personal';
        const maxPorVehiculo = db.montoMaximo[cliente.tipoVehiculo];
        const maxPorSueldo = cliente.sueldo * 5;
        const montoMaximoAdecuado = (monto <= maxPorVehiculo && monto <= maxPorSueldo);
        if (sueldoAdecuado && scoreAdecuado && tipoAdecuado && usoAdecuado && montoMaximoAdecuado) {
            const tasa = db.tasaInteres[cliente.score];
            const plazo = (cliente.sueldo >= 4000) ? 5 : 3;
            return `Aprobado: Tasa ${tasa}%, Plazo ${plazo} años`;
        } else {
            if (!sueldoAdecuado) return "No elegible: Sueldo insuficiente.";
            if (!montoMaximoAdecuado) return `No elegible: Monto excede el máximo permitido (Max: $${Math.min(maxPorVehiculo, maxPorSueldo)}).`;
            if (!scoreAdecuado) return "No elegible: Score de crédito no es 'bueno' o 'regular'.";
            return "No es elegible para financiamiento (Revisar score o uso del vehículo)";
        }
    }
    
    // (La función 'consultarClientePorNombre')
    function consultarClientePorNombre(nombreCliente) {
        const db = getDB();
        const cliente = db.usuarios.find(u => u.nombre === nombreCliente.toLowerCase());
        if (cliente) {
            return `
                <h3>Información del Cliente: ${cliente.nombre.toUpperCase()}</h3>
                <p><strong>Edad:</strong> ${cliente.edad} años</p>
                <p><strong>Ingreso:</strong> $${cliente.sueldo}</p>
                <p><strong>Score de Crédito:</strong> ${cliente.score.charAt(0).toUpperCase() + cliente.score.slice(1)}</p>
                <p><strong>Tipo de Vehículo:</strong> ${cliente.tipoVehiculo.charAt(0).toUpperCase() + cliente.tipoVehiculo.slice(1)}</p>
                <p><strong>Uso del Vehículo:</strong> ${cliente.uso.charAt(0).toUpperCase() + cliente.uso.slice(1)}</p>
                <p><strong>Antigüedad:</strong> ${cliente.antiguedad} años</p>
            `;
        } else {
            return "Cliente no registrado.";
        }
    }

    // (La función 'altaNuevoCliente')
    function altaNuevoCliente(clienteData) {
        const db = getDB();
        const newId = db.usuarios.length > 0 ? Math.max(...db.usuarios.map(u => u.id || 0)) + 1 : 1;
        const nuevoCliente = { id: newId, ...clienteData, nombre: clienteData.nombre.toLowerCase() };
        if (db.usuarios.some(u => u.nombre === nuevoCliente.nombre)) {
            return { success: false, message: "Error: Ya existe un cliente con ese nombre." };
        }
        db.usuarios.push(nuevoCliente);
        saveDB(db);
        return { success: true, message: `Cliente '${clienteData.nombre}' registrado con éxito.` };
    }


    // --- GESTIÓN DE VISTAS ---

    function loadView(viewName) {
        document.querySelectorAll('.nav-button').forEach(btn => btn.classList.remove('active'));
        mainContent.innerHTML = Vistas[viewName];
        
        document.getElementById(`nav-${viewName}`).classList.add('active');

        connectViewEvents(viewName);
    }

    function connectViewEvents(viewName) {
        switch (viewName) {
            case 'inicio':
                // No hay eventos en la página de inicio
                break;
                
            case 'evaluar': 
                const btnVerificarVista = document.getElementById('btn-verificar-cliente-vista');
                const inputNombreEvaluar = document.getElementById('nombreClienteEvaluar');
                const inputMontoSolicitado = document.getElementById('montoSolicitado');
                const resultadoVerificar = document.getElementById('resultadoVerificar');

                btnVerificarVista.addEventListener('click', () => {
                    const nombre = inputNombreEvaluar.value;
                    const monto = parseInt(inputMontoSolicitado.value, 10);
                    resultadoVerificar.textContent = verificarFinanciamiento(nombre, monto);
                });
                break;

            case 'consultar':
                const btnBuscarClienteVista = document.getElementById('btn-buscar-cliente-vista');
                const inputNombreConsulta = document.getElementById('nombreClienteConsulta');
                const resultadoConsulta = document.getElementById('resultadoConsulta');

                btnBuscarClienteVista.addEventListener('click', () => {
                    const nombre = inputNombreConsulta.value;
                    resultadoConsulta.innerHTML = consultarClientePorNombre(nombre);
                });
                break;

            case 'listar':
                const btnActualizarLista = document.getElementById('btn-actualizar-lista');
                const listaClientesResultados = document.getElementById('listaClientesResultados');

                const renderListaClientes = () => {
                    const db = getDB();
                    if (!db || db.usuarios.length === 0) {
                        listaClientesResultados.innerHTML = '<p>No hay clientes registrados.</p>';
                        return;
                    }
                    let tableHTML = `<table class="tabla-clientes"><thead>...</thead><tbody>`; 
                    tableHTML = `
                        <table class="tabla-clientes">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Sueldo</th>
                                    <th>Score</th>
                                    <th>Tipo Veh.</th>
                                    <th>Uso Veh.</th>
                                    <th>Edad</th>
                                    <th>Antigüedad</th>
                                </tr>
                            </thead>
                            <tbody>
                    `;
                    db.usuarios.forEach(cliente => {
                        tableHTML += `
                            <tr>
                                <td>${cliente.nombre.toUpperCase()}</td>
                                <td>$${cliente.sueldo}</td>
                                <td>${cliente.score}</td>
                                <td>${cliente.tipoVehiculo}</td>
                                <td>${cliente.uso}</td>
                                <td>${cliente.edad}</td>
                                <td>${cliente.antiguedad}</td>
                            </tr>
                        `;
                    });
                    tableHTML += `</tbody></table>`;
                    listaClientesResultados.innerHTML = tableHTML;
                };

                btnActualizarLista.addEventListener('click', renderListaClientes);
                renderListaClientes();
                break;

            case 'alta':
                const btnGuardarCliente = document.getElementById('btn-guardar-cliente');
                const resultadoAlta = document.getElementById('resultadoAlta');

                btnGuardarCliente.addEventListener('click', () => {
                    const nombre = document.getElementById('altaNombre').value;
                    const sueldo = parseInt(document.getElementById('altaSueldo').value, 10);
                    const score = document.getElementById('altaScore').value;
                    const tipoVehiculo = document.getElementById('altaTipoVehiculo').value;
                    const uso = document.getElementById('altaUso').value;
                    const edad = parseInt(document.getElementById('altaEdad').value, 10);
                    const antiguedad = parseInt(document.getElementById('altaAntiguedad').value, 10);

                    if (!nombre || isNaN(sueldo) || isNaN(edad) || isNaN(antiguedad) || sueldo <=0 || edad <=0 || antiguedad <=0) {
                        resultadoAlta.textContent = "Error: Por favor, completa todos los campos correctamente.";
                        resultadoAlta.style.color = 'red';
                        return;
                    }

                    const clienteData = { nombre, sueldo, score, tipoVehiculo, uso, edad, antiguedad };
                    const response = altaNuevoCliente(clienteData);
                    
                    if (response.success) {
                        resultadoAlta.textContent = response.message;
                        resultadoAlta.style.color = 'green';
                        document.getElementById('altaNombre').value = '';
                        document.getElementById('altaSueldo').value = '';
                        document.getElementById('altaEdad').value = '';
                        document.getElementById('altaAntiguedad').value = '';
                    } else {
                        resultadoAlta.textContent = response.message;
                        resultadoAlta.style.color = 'red';
                    }
                });
                break;
        }
    }


    // --- CONEXIÓN DE EVENTOS (Listeners) ---
    navInicio.addEventListener('click', () => loadView('inicio'));
    navEvaluar.addEventListener('click', () => loadView('evaluar'));
    navConsultar.addEventListener('click', () => loadView('consultar'));
    navListar.addEventListener('click', () => loadView('listar'));
    navAlta.addEventListener('click', () => loadView('alta'));

    // Evento para el botón de Logout
    btnLogout.addEventListener('click', () => {
        sessionStorage.removeItem('sesionActiva');
        window.location.href = 'index.html';
    });

    // --- INICIALIZACIÓN ---
    spanWelcome.textContent = `¡Hola, ${nombreEmpleado}!`;

    // Cargar la vista de "Inicio" por defecto
    loadView('inicio');
});