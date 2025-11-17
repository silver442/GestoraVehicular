// Este archivo contiene el HTML de cada "vista" de la aplicación.

const Vistas = {
    // ================== CAMBIOS AQUÍ ==================

    // VISTA "INICIO" (Solo la imagen)
    inicio: `
        <div class="imagen-contenedor-full">
            <img src="Ford-83.jpg" alt="Foto de camioneta Ford">
        </div>
    `,

    // VISTA DE "evaluar"
    evaluar: `
        <div class="vista-content">
            <div class="controles-vista">
                <h2>Evaluación de Crédito</h2>
                <div class="campo">
                    <label for="nombreClienteEvaluar">Nombre del Cliente a evaluar:</label>
                    <input type="text" id="nombreClienteEvaluar" placeholder="Escribe juan, maria o pedro">
                </div>
                
                <div class="campo">
                    <label for="montoSolicitado">Monto solicitado:</label>
                    <input type="number" id="montoSolicitado" placeholder="Ej: 15000">
                </div>

                <button id="btn-verificar-cliente-vista" class="btn-primary">Verificar Crédito</button>
            </div>
            <div class="resultado-contenedor-vista">
                <p id="resultadoVerificar">Resultado aparecerá aquí</p>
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