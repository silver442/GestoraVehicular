// Este archivo contiene el HTML de cada "vista" de la aplicación.

const Vistas = {
    // ================== CAMBIOS AQUÍ ==================

    // VISTA "INICIO" (Solo la imagen)
    inicio: `
        <div class="imagen-contenedor-full">
            <img src="img/Ford-83.jpg" alt="Foto de camioneta Ford">
        </div>
    `,

    // VISTA DE "evaluar"
    evaluar: `
        <div class="vista-content">
            <div class="controles-vista">
                <h2>Evaluación de Crédito (Nuevo Solicitante)</h2>
                
                <div class="campo">
                    <label for="evalNombre">Nombre del Solicitante:</label>
                    <input type="text" id="evalNombre" placeholder="Ej: Ana López">
                </div>

                <div class="campo">
                    <label for="evalSalario">Salario Mensual ($):</label>
                    <input type="number" id="evalSalario" placeholder="Ej: 8500">
                </div>

                <div class="campo">
                    <label for="evalGastos">Gastos Mensuales Fijos ($):</label>
                    <input type="number" id="evalGastos" placeholder="Ej: 3000">
                </div>
                
                <div class="campo">
                    <label for="evalMonto">Monto Solicitado ($):</label>
                    <input type="number" id="evalMonto" placeholder="Ej: 50000">
                </div>

                <button id="btn-calcular-oferta-vista" class="btn-primary">Calcular Oferta</button>
            </div>
            <div class="resultado-contenedor-vista" id="resultadoEvaluacion">
                <p>La oferta de financiamiento aparecerá aquí</p>
            </div>
        </div>
    `,

    // Vista "Consultar" 
    consultar: `
        <div class="vista-content">
            <h2>Consultar Cliente</h2>
            <div class="controles-vista">
                <div class="campo">
                    <label for="nombreClienteConsulta">Buscar cliente por nombre:</label>
                    <input type="text" id="nombreClienteConsulta" placeholder="Ej: juan">
                </div>
                <button id="btn-buscar-cliente-vista" class="btn-primary">Buscar</button>
            </div>
            <div class="resultado-contenedor-vista" id="resultadoConsulta">
                <p>Información del cliente aparecerá aquí</p>
            </div>
        </div>
    `,

    // Vista "Listar" 
    listar: `
        <div class="vista-content">
            <h2>Listado de Clientes</h2>
            <div class="controles-vista">
                <button id="btn-actualizar-lista" class="btn-primary">Actualizar Lista</button>
            </div>
            <div class="resultado-contenedor-vista" id="listaClientesResultados">
                <p>Cargando lista de clientes...</p>
            </div>
        </div>
    `,

    // Vista "Alta" 
    alta: `
        <div class="vista-content">
            <h2>Alta de Nuevo Cliente</h2>
            <div class="controles-vista">
                <div class="campo">
                    <label for="altaNombre">Nombre:</label>
                    <input type="text" id="altaNombre" placeholder="Ej: nuevo">
                </div>
                <div class="campo">
                    <label for="altaSueldo">Sueldo:</label>
                    <input type="number" id="altaSueldo" placeholder="Ej: 4500">
                </div>
                <div class="campo">
                    <label for="altaScore">Score de Crédito:</label>
                    <select id="altaScore">
                        <option value="bueno">Bueno</option>
                        <option value="regular">Regular</option>
                        <option value="malo">Malo</option>
                    </select>
                </div>
                <div class="campo">
                    <label for="altaTipoVehiculo">Tipo de Vehículo:</label>
                    <select id="altaTipoVehiculo">
                        <option value="sedan">Sedan</option>
                        <option value="suv">SUV</option>
                        <option value="camioneta">Camioneta</option>
                    </select>
                </div>
                <div class="campo">
                    <label for="altaUso">Uso del Vehículo:</label>
                    <select id="altaUso">
                        <option value="personal">Personal</option>
                        <option value="comercial">Comercial</option>
                    </select>
                </div>
                <div class="campo">
                    <label for="altaEdad">Edad:</label>
                    <input type="number" id="altaEdad" placeholder="Ej: 28">
                </div>
                <div class="campo">
                    <label for="altaAntiguedad">Antigüedad (años):</label>
                    <input type="number" id="altaAntiguedad" placeholder="Ej: 3">
                </div>
                <button id="btn-guardar-cliente" class="btn-primary">Guardar Cliente</button>
            </div>
            <div class="resultado-contenedor-vista">
                <p id="resultadoAlta">Estado del alta aparecerá aquí</p>
            </div>
        </div>
    `
};