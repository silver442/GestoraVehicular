// --- CONFIGURACIÓN INICIAL ---
document.addEventListener('DOMContentLoaded', () => {

    // --- LECTURA DE LA SESIÓN ACTIVA ---
    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'));
    const nombreEmpleado = sesion.usuario.charAt(0).toUpperCase() + sesion.usuario.slice(1);

    // --- FUNCIÓN DE LOCAL STORAGE ---
    // Función para LEER la base de datos de CLIENTES
    function getDB() {
        return JSON.parse(localStorage.getItem('dbFinanciamiento'));
    }
    // Función para GUARDAR la base de datos de CLIENTES
    function saveDB(db) {
        localStorage.setItem('dbFinanciamiento', JSON.stringify(db));
    }

    // --- SELECCIÓN DE ELEMENTOS DEL HTML  ---
    const mainContent = document.getElementById('main-content');
    const spanWelcome = document.getElementById('welcome-user'); // Saludo
    const btnLogout = document.getElementById('btn-logout'); // Botón de salir

    // Botones de navegación
    const navInicio = document.getElementById('nav-inicio');
    const navEvaluar = document.getElementById('nav-evaluar');
    const navConsultar = document.getElementById('nav-consultar');
    const navListar = document.getElementById('nav-listar');
    const navAlta = document.getElementById('nav-alta');

    // --- LÓGICA DE NEGOCIO ---

    /**
     * Calcula la mensualidad de un préstamo.
     * @param {number} P - Monto del préstamo (Principal)
     * @param {number} i - Tasa de interés MENSUAL (ej: 0.01 para 1%)
     * @param {number} n - Número total de MESES
     */
    function calcularMensualidad(P, i, n) {
        if (i === 0) return P / n; // Interés 0
        return P * (i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
    }

    /**
     * Calcula el monto máximo que se puede prestar basado en la mensualidad.
     * @param {number} M - Mensualidad MÁXIMA que puede pagar
     * @param {number} i - Tasa de interés MENSUAL
     * @param {number} n - Número total de MESES
     */
    function calcularMontoMaximo(M, i, n) {
        if (i === 0) return M * n;
        return M * (Math.pow(1 + i, n) - 1) / (i * Math.pow(1 + i, n));
    }


    /**
     * Lógica principal para la calculadora de ofertas
     */
    function generarOferta(salario, gastos, montoSol) {
        
        const ingresoLibre = salario - gastos;
        
        // Validar ingreso básico
        if (ingresoLibre <= 1000) {
            return {
                aprobado: false,
                mensaje: "Rechazado: El ingreso disponible (Salario - Gastos) es insuficiente."
            };
        }

        // Asignar Tasa y Plazo según el perfil (salario)
        let tasaAnual, plazoAnos;
        
        if (salario >= 10000) {
            tasaAnual = 9.5; // Tasa Buena
            plazoAnos = 5;
        } else if (salario >= 6000) {
            tasaAnual = 12.5; // Tasa Regular
            plazoAnos = 4;
        } else {
            tasaAnual = 16.0; // Tasa Alta
            plazoAnos = 3;
        }

        const tasaMensual = (tasaAnual / 100) / 12;
        const plazoMeses = plazoAnos * 12;

        // Calcular capacidad de pago del cliente
        // (Suponemos que puede destinar el 40% de su ingreso libre al pago)
        const capacidadPagoMensual = ingresoLibre * 0.40;

        // Calcular la mensualidad de lo que SÍ PIDIÓ
        const mensualidadSolicitada = calcularMensualidad(montoSol, tasaMensual, plazoMeses);

        // Tomar Decisión
        
        // CASO 1: ¡APROBADO! Puede pagar lo que pidió.
        if (mensualidadSolicitada <= capacidadPagoMensual) {
            return {
                aprobado: true,
                mensaje: `¡Aprobado!`,
                oferta: `Monto: $${montoSol.toFixed(2)}`,
                plazo: `${plazoAnos} años (${plazoMeses} meses)`,
                tasa: `${tasaAnual}% anual`,
                mensualidad: `$${mensualidadSolicitada.toFixed(2)}`
            };
        }

        // CASO 2: CONTRAOFERTA. No puede pagar lo que pidió, pero le ofrecemos lo que sí puede.
        const montoMaxOfertado = calcularMontoMaximo(capacidadPagoMensual, tasaMensual, plazoMeses);

        // (Si el monto máximo es muy bajo, lo rechazamos)
        if (montoMaxOfertado < 1000) {
            return {
                aprobado: false,
                mensaje: "Rechazado: El monto solicitado excede la capacidad de pago."
            };
        }

        // Generamos la contraoferta
        return {
            aprobado: "contraoferta",
            mensaje: `El monto solicitado excede la capacidad. <strong>Contraoferta disponible:</strong>`,
            oferta: `Monto Máximo: $${montoMaxOfertado.toFixed(2)}`,
            plazo: `${plazoAnos} años (${plazoMeses} meses)`,
            tasa: `${tasaAnual}% anual`,
            mensualidad: `$${capacidadPagoMensual.toFixed(2)}`
        };
    }
    
    // ==================================================================
    // LÓGICA (Usada por las pestañas "Consultar", "Listar", "Alta")
    // ==================================================================

    // Consulta datos de un CLIENTE específico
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

    // (para la pestaña "Alta")
    function altaNuevoCliente(clienteData) {
        const db = getDB();
        const newId = db.usuarios.length > 0 ? Math.max(...db.usuarios.map(u => u.id || 0)) + 1 : 1;
        const nuevoCliente = { id: newId, ...clienteData, nombre: clienteData.nombre.toLowerCase() };

        // Evitar duplicados por nombre
        if (db.usuarios.some(u => u.nombre === nuevoCliente.nombre)) {
            return { success: false, message: "Error: Ya existe un cliente con ese nombre." };
        }

        db.usuarios.push(nuevoCliente);
        saveDB(db);
        return { success: true, message: `Cliente '${clienteData.nombre}' registrado con éxito.` };
    }


    // --- GESTIÓN DE VISTAS (Conecta todo) ---

    // Función para cargar una vista en el main-content
    function loadView(viewName) {
        document.querySelectorAll('.nav-button').forEach(btn => btn.classList.remove('active'));
        mainContent.innerHTML = Vistas[viewName];
        
        document.getElementById(`nav-${viewName}`).classList.add('active');
        
        connectViewEvents(viewName);
    }

    // Función para conectar eventos específicos de cada vista
    function connectViewEvents(viewName) {
        switch (viewName) {
            
            case 'inicio':
                // No hay eventos en la página de inicio
                break;
                
            case 'evaluar': 
                
                const btnCalcular = document.getElementById('btn-calcular-oferta-vista');
                const resultadoEvaluacion = document.getElementById('resultadoEvaluacion');
                
                btnCalcular.addEventListener('click', () => {
                    // Leemos los valores del nuevo formulario
                    const nombre = document.getElementById('evalNombre').value;
                    const salario = parseFloat(document.getElementById('evalSalario').value);
                    const gastos = parseFloat(document.getElementById('evalGastos').value);
                    const monto = parseFloat(document.getElementById('evalMonto').value);

                    //  Validación simple
                    if (!nombre || isNaN(salario) || isNaN(gastos) || isNaN(monto) || salario <= 0 || monto <= 0) {
                        resultadoEvaluacion.innerHTML = `<p style="color: red; font-weight: bold;">Error: Completa todos los campos con valores válidos.</p>`;
                        return;
                    }
                    if (gastos >= salario) {
                         resultadoEvaluacion.innerHTML = `<p style="color: red; font-weight: bold;">Error: Los gastos no pueden ser mayores o iguales al salario.</p>`;
                        return;
                    }

                    // Llamamos a la nueva calculadora
                    const oferta = generarOferta(salario, gastos, monto);

                    // Mostramos el resultado
                    let htmlResultado = `<h3>Resultado para ${nombre}:</h3>`;
                    
                    if (oferta.aprobado === true) {
                        htmlResultado += `<p style="color: green; font-weight: bold;">${oferta.mensaje}</p>`;
                        htmlResultado += `<ul>
                                            <li><strong>${oferta.oferta}</strong></li>
                                            <li><strong>Plazo:</strong> ${oferta.plazo}</li>
                                            <li><strong>Tasa:</strong> ${oferta.tasa}</li>
                                            <li><strong>Mensualidad aprox:</strong> ${oferta.mensualidad}</li>
                                         </ul>`;
                    } else if (oferta.aprobado === "contraoferta") {
                        htmlResultado += `<p style="color: #c88700; font-weight: bold;">${oferta.mensaje}</p>`;
                        htmlResultado += `<ul>
                                            <li><strong>${oferta.oferta}</strong></li>
                                            <li><strong>Plazo:</strong> ${oferta.plazo}</li>
                                            <li><strong>Tasa:</strong> ${oferta.tasa}</li>
                                            <li><strong>Mensualidad aprox:</strong> ${oferta.mensualidad}</li>
                                         </ul>`;
                    } else { // Rechazado
                        htmlResultado += `<p style="color: red; font-weight: bold;">${oferta.mensaje}</p>`;
                    }
                    
                    resultadoEvaluacion.innerHTML = htmlResultado;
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

                    // encabezados de la tabla
                    let tableHTML = `
                        <table class="tabla-clientes">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Edad</th>
                                    <th>Sueldo</th>
                                    <th>Antigüedad</th>
                                    <th>Score</th>
                                    <th>Tipo Veh.</th>
                                    <th>Uso Veh.</th>
                                </tr>
                            </thead>
                            <tbody>
                    `;
                    
                    // filas
                    db.usuarios.forEach(cliente => {
                        tableHTML += `
                            <tr>
                                <td>${cliente.nombre.toUpperCase()}</td>
                                <td>${cliente.edad}</td>
                                <td>$${cliente.sueldo}</td>
                                <td>${cliente.antiguedad}</td>
                                <td>${cliente.score}</td>
                                <td>${cliente.tipoVehiculo}</td>
                                <td>${cliente.uso}</td>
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

                    if (!nombre || isNaN(sueldo) || isNaN(edad) || isNaN(antiguedad) || sueldo <=0 || edad <=0 || antiguedad < 0) {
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