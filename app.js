// --- 1. CONFIGURACIÓN INICIAL ---
// Esperamos a que todo el HTML esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // --- 2. BASE DE DATOS (Tus hechos de Prolog) ---
    // Esta es la información que guardaremos en Local Storage
    const datosIniciales = {
        usuarios: [
            {
                nombre: 'juan',
                sueldo: 4000,
                score: 'bueno',
                tipoVehiculo: 'sedan',
                uso: 'personal',
                edad: 35,
                antiguedad: 5
            },
            {
                nombre: 'maria',
                sueldo: 6000,
                score: 'regular',
                tipoVehiculo: 'suv',
                uso: 'personal',
                edad: 40,
                antiguedad: 8
            },
            {
                nombre: 'pedro',
                sueldo: 8000,
                score: 'bueno',
                tipoVehiculo: 'camioneta',
                uso: 'personal',
                edad: 30,
                antiguedad: 6
            }
        ],
        montoMaximo: {
            sedan: 20000,
            suv: 30000,
            camioneta: 25000
        },
        tasaInteres: {
            bueno: 5,
            regular: 10
        }
    };

    // --- 3. FUNCIONES DE LOCAL STORAGE ---

    // Función para "sembrar" los datos si no existen
    function inicializarBaseDeDatos() {
        if (!localStorage.getItem('dbFinanciamiento')) {
            localStorage.setItem('dbFinanciamiento', JSON.stringify(datosIniciales));
            console.log('Base de datos inicializada en Local Storage.');
        }
    }

    // Función para LEER la base de datos
    function getDB() {
        return JSON.parse(localStorage.getItem('dbFinanciamiento'));
    }

    // --- 4. SELECCIÓN DE ELEMENTOS DEL HTML ---
    const inputNombre = document.getElementById('nombre');
    const inputMonto = document.getElementById('monto');
    const pResultado = document.getElementById('resultado');

    const btnVerificar = document.getElementById('btn-verificar');
    const btnConsultar = document.getElementById('btn-consultar');
    const btnListar = document.getElementById('btn-listar');
    const btnLimpiar = document.getElementById('btn-limpiar');

    // --- 5. LÓGICA DE NEGOCIO (Tus reglas de Prolog) ---

    function verificarFinanciamiento(nombreUsuario, monto) {
        const db = getDB();
        if (!db) return "Error: La base de datos no está inicializada.";

        const usuario = db.usuarios.find(u => u.nombre === nombreUsuario.toLowerCase());
        if (!usuario) return "Usuario no registrado";
        
        if (isNaN(monto) || monto <= 0) return "Por favor, ingresa un monto válido.";

        // Aplicamos todas las reglas de Prolog
        const sueldoAdecuado = usuario.sueldo >= 3500;
        const scoreAdecuado = (usuario.score === 'bueno' || usuario.score === 'regular');
        const tipoAdecuado = ['sedan', 'suv', 'camioneta'].includes(usuario.tipoVehiculo);
        const usoAdecuado = usuario.uso === 'personal';

        const maxPorVehiculo = db.montoMaximo[usuario.tipoVehiculo];
        const maxPorSueldo = usuario.sueldo * 5;
        const montoMaximoAdecuado = (monto <= maxPorVehiculo && monto <= maxPorSueldo);

        // Decisión final
        if (sueldoAdecuado && scoreAdecuado && tipoAdecuado && usoAdecuado && montoMaximoAdecuado) {
            const tasa = db.tasaInteres[usuario.score];
            const plazo = (usuario.sueldo >= 4000) ? 5 : 3;
            
            return `Aprobado: Tasa ${tasa}%, Plazo ${plazo} años`;
        } else {
            // Damos retroalimentación más específica
            if (!sueldoAdecuado) return "No elegible: Sueldo insuficiente.";
            if (!montoMaximoAdecuado) return `No elegible: Monto excede el máximo permitido (Max: $${Math.min(maxPorVehiculo, maxPorSueldo)}).`;
            return "No es elegible para financiamiento (Score o uso)";
        }
    }

    function consultarUsuario(nombreUsuario) {
        const db = getDB();
        const usuario = db.usuarios.find(u => u.nombre === nombreUsuario.toLowerCase());

        if (usuario) {
            return `Usuario: ${usuario.nombre}, Edad: ${usuario.edad}, Ingreso: $${usuario.sueldo}, Antigüedad: ${usuario.antiguedad} años.`;
        } else {
            return "Usuario no registrado";
        }
    }

    function listarUsuarios() {
        const db = getDB();
        const nombres = db.usuarios.map(u => u.nombre);
        return `Usuarios registrados: ${nombres.join(', ')}.`;
    }

    function limpiarCampos() {
        inputNombre.value = '';
        inputMonto.value = '';
        pResultado.textContent = 'Resultado aparecerá aquí';
    }

    // --- 6. CONEXIÓN DE EVENTOS (Listeners) ---

    // Conectamos el botón "Verificar"
    btnVerificar.addEventListener('click', () => {
        const nombre = inputNombre.value;
        const monto = parseInt(inputMonto.value, 10);
        pResultado.textContent = verificarFinanciamiento(nombre, monto);
    });

    // Conectamos el botón "Consultar"
    btnConsultar.addEventListener('click', () => {
        const nombre = inputNombre.value;
        pResultado.textContent = consultarUsuario(nombre);
    });

    // Conectamos el botón "Listar"
    btnListar.addEventListener('click', () => {
        pResultado.textContent = listarUsuarios();
    });

    // Conectamos el botón "Limpiar"
    btnLimpiar.addEventListener('click', () => {
        limpiarCampos();
    });

    // --- 7. INICIALIZACIÓN ---
    // Al cargar la página, nos aseguramos de que los datos estén en Local Storage
    inicializarBaseDeDatos();
});