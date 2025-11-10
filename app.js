// --- 1. CONFIGURACIÓN INICIAL ---
document.addEventListener('DOMContentLoaded', () => {

    // --- 2. LEEMOS LA SESIÓN ACTIVA ---
    // (El "Guardián" en sistema.html ya confirmó que la sesión existe)
    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'));
    // Capitalizamos el nombre para el saludo: "Samantha"
    const nombreEmpleado = sesion.usuario.charAt(0).toUpperCase() + sesion.usuario.slice(1);

    // --- 3. FUNCIÓN DE LOCAL STORAGE ---
    // Función para LEER la base de datos de CLIENTES
    function getDB() {
        return JSON.parse(localStorage.getItem('dbFinanciamiento'));
    }

    // --- 4. SELECCIÓN DE ELEMENTOS DEL HTML ---
    const inputNombreCliente = document.getElementById('nombre'); // Campo para el cliente
    const inputMonto = document.getElementById('monto');
    const pResultado = document.getElementById('resultado');
    const spanWelcome = document.getElementById('welcome-user'); // Saludo

    const btnVerificar = document.getElementById('btn-verificar');
    const btnConsultar = document.getElementById('btn-consultar');
    const btnListar = document.getElementById('btn-listar');
    const btnLimpiar = document.getElementById('btn-limpiar');
    const btnLogout = document.getElementById('btn-logout'); // Botón de salir

    // --- 5. LÓGICA DE NEGOCIO (Tus reglas de Prolog) ---

    // Esta función evalúa al CLIENTE (juan, maria, pedro)
    function verificarFinanciamiento(nombreCliente, monto) {
        const db = getDB();
        if (!db) return "Error: La base de datos no está inicializada.";

        // Buscamos al cliente en minúsculas
        const cliente = db.usuarios.find(u => u.nombre === nombreCliente.toLowerCase());
        if (!cliente) return "Cliente no registrado";
        
        if (isNaN(monto) || monto <= 0) return "Por favor, ingresa un monto válido.";

        // % Evaluación del sueldo adecuado
        const sueldoAdecuado = cliente.sueldo >= 3500;

        // % Evaluación del score de crédito adecuado
        const scoreAdecuado = (cliente.score === 'bueno' || cliente.score === 'regular');

        // % Evaluación del tipo de vehículo adecuado
        const tipoAdecuado = ['sedan', 'suv', 'camioneta'].includes(cliente.tipoVehiculo);
        
        // % Evaluación del uso adecuado
        const usoAdecuado = cliente.uso === 'personal';

        // % Monto máximo de financiación
        const maxPorVehiculo = db.montoMaximo[cliente.tipoVehiculo];
        const maxPorSueldo = cliente.sueldo * 5;
        const montoMaximoAdecuado = (monto <= maxPorVehiculo && monto <= maxPorSueldo);

        // Decisión final
        if (sueldoAdecuado && scoreAdecuado && tipoAdecuado && usoAdecuado && montoMaximoAdecuado) {
            // % Calcular tasa y periodo
            const tasa = db.tasaInteres[cliente.score];
            const plazo = (cliente.sueldo >= 4000) ? 5 : 3;
            
            return `Aprobado: Tasa ${tasa}%, Plazo ${plazo} años`;
        } else {
            // Damos retroalimentación más específica
            if (!sueldoAdecuado) return "No elegible: Sueldo insuficiente.";
            if (!montoMaximoAdecuado) return `No elegible: Monto excede el máximo permitido (Max: $${Math.min(maxPorVehiculo, maxPorSueldo)}).`;
            if (!scoreAdecuado) return "No elegible: Score de crédito no es 'bueno' o 'regular'.";
            return "No es elegible para financiamiento (Revisar score o uso del vehículo)";
        }
    }

    // Consulta datos del CLIENTE
    function consultarUsuario(nombreCliente) {
        const db = getDB();
        // Buscamos al cliente en minúsculas
        const cliente = db.usuarios.find(u => u.nombre === nombreCliente.toLowerCase());

        if (cliente) {
            return `Cliente: ${cliente.nombre}, Edad: ${cliente.edad}, Ingreso: $${cliente.sueldo}, Antigüedad: ${cliente.antigüedad} años.`;
        } else {
            return "Cliente no registrado";
        }
    }

    // Lista los CLIENTES
    function listarUsuarios() {
        const db = getDB();
        const nombres = db.usuarios.map(u => u.nombre);
        return `Clientes registrados: ${nombres.join(', ')}.`;
    }

    // Limpia los campos de entrada
    function limpiarCampos() {
        inputNombreCliente.value = '';
        inputMonto.value = '';
        pResultado.textContent = 'Resultado aparecerá aquí';
    }

    // --- 6. CONEXIÓN DE EVENTOS (Listeners) ---

    btnVerificar.addEventListener('click', () => {
        const nombre = inputNombreCliente.value; // Leemos el nombre del CLIENTE del input
        const monto = parseInt(inputMonto.value, 10);
        pResultado.textContent = verificarFinanciamiento(nombre, monto);
    });

    btnConsultar.addEventListener('click', () => {
        const nombre = inputNombreCliente.value; // Leemos el nombre del CLIENTE del input
        pResultado.textContent = consultarUsuario(nombre);
    });

    btnListar.addEventListener('click', () => {
        pResultado.textContent = listarUsuarios();
    });

    btnLimpiar.addEventListener('click', () => {
        limpiarCampos();
    });

    btnLogout.addEventListener('click', () => {
        // Borramos la sesión del empleado
        sessionStorage.removeItem('sesionActiva');
        // Lo mandamos de regreso al login
        window.location.href = 'index.html';
    });

    // --- 7. INICIALIZACIÓN ---
    // Damos la bienvenida al EMPLEADO
    spanWelcome.textContent = `¡Hola, ${nombreEmpleado}!`;
});