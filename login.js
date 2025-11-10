// Esperamos a que la página de login cargue
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. BASE DE DATOS DE EMPLEADOS (PARA LOGIN) ---
    // Estos son los únicos usuarios que pueden entrar al sistema
    const empleados = [
        { user: 'samantha', pass: '1916700' },
        { user: 'silvestre', pass: '1938439' },
        { user: 'tharek', pass: '1871949' },
        { user: 'roberto', pass: '1910500' }
    ];

    // --- 2. BASE DE DATOS DE CLIENTES (LOS DATOS DE PROLOG) ---
    // Esta función crea los datos de 'juan', 'maria', etc. en LocalStorage
    // para que el sistema tenga a quién evaluar.
    function inicializarBaseDeDatos() {
        if (!localStorage.getItem('dbFinanciamiento')) {
            const datosIniciales = {
                usuarios: [
                    { nombre: 'juan', sueldo: 4000, score: 'bueno', tipoVehiculo: 'sedan', uso: 'personal', edad: 35, antiguedad: 5 },
                    { nombre: 'maria', sueldo: 6000, score: 'regular', tipoVehiculo: 'suv', uso: 'personal', edad: 40, antiguedad: 8 },
                    { nombre: 'pedro', sueldo: 8000, score: 'bueno', tipoVehiculo: 'camioneta', uso: 'personal', edad: 30, antiguedad: 6 }
                ],
                montoMaximo: { sedan: 20000, suv: 30000, camioneta: 25000 },
                tasaInteres: { bueno: 5, regular: 10 }
            };
            localStorage.setItem('dbFinanciamiento', JSON.stringify(datosIniciales));
            console.log('Base de datos de CLIENTES inicializada.');
        }
    }

    // --- 3. LÓGICA DE LOGIN ---
    const btnLogin = document.getElementById('btn-login');
    const inputUser = document.getElementById('username');
    const inputPass = document.getElementById('password');
    const pError = document.getElementById('login-error');

    btnLogin.addEventListener('click', () => {
        const username = inputUser.value.toLowerCase(); // Convertimos a minúsculas
        const password = inputPass.value;

        // Buscamos al empleado en nuestra lista
        const empleadoEncontrado = empleados.find(e => e.user === username && e.pass === password);

        if (empleadoEncontrado) {
            // ¡Éxito!
            pError.textContent = '';
            const sesion = {
                usuario: username, // Guardamos el nombre del empleado
                logeado: true
            };
            
            // Guardamos en sessionStorage (se borra al cerrar el navegador)
            sessionStorage.setItem('sesionActiva', JSON.stringify(sesion));
            
            // Redirigimos a la página del sistema
            window.location.href = 'sistema.html';

        } else {
            // Error
            pError.textContent = 'Usuario o contraseña incorrectos.';
        }
    });

    // --- 4. INICIALIZACIÓN ---
    // Preparamos la base de datos de clientes en LocalStorage
    inicializarBaseDeDatos();
});