/**
 * SISTEMA LOGÍSTICO COMPONENT — MATEMÁTICAS APLICADAS Y CAPTURA DEL DOM
 */

/**
 * Validador modular para chequear inputs antes de procesar operaciones matemáticas
 * Retorna true si halla campos vacíos o valores no permitidos (negativos/cero).
 */
function verificarErroresFormulario(listaInputIds) {
    let banderaError = false;
    
    listaInputIds.forEach(id => {
        const campo = document.getElementById(id);
        const valorNumerico = parseFloat(campo.value);
        
        // Si está vacío o es un número inválido / menor o igual a cero
        if (isNaN(valorNumerico) || valorNumerico <= 0) {
            campo.style.borderColor = "#ef4444"; // Color Rojo de Alerta
            campo.style.boxShadow = "0 0 0 3px rgba(239, 68, 68, 0.2)";
            banderaError = true;
        } else {
            campo.style.borderColor = "rgba(255, 255, 255, 0.08)"; // Retorna al estilo base
            campo.style.boxShadow = "none";
        }
    });
    
    return banderaError;
}

/**
 * PROCESAMIENTO ALGORÍTMICO DEL ESCENARIO A: PRECIOS DE ALIMENTOS
 */
function ejecutarAnalisisPrecios() {
    const IDs = ['precio-base', 'precio-nuevo', 'volumen-semanal', 'tiempo-evaluacion'];
    
    // Ejecutar validación preventiva de campos
    if (verificarErroresFormulario(IDs)) {
        alert("ERROR: Verifique que todos los campos numéricos contengan valores positivos mayores a cero.");
        return;
    }

    // Captura estricta de elementos del árbol DOM
    const itemNombre = document.getElementById('prod-seleccionado').value;
    const pAnterior = parseFloat(document.getElementById('precio-base').value);
    const pActual = parseFloat(document.getElementById('precio-nuevo').value);
    const cantidadSemana = parseFloat(document.getElementById('volumen-semanal').value);
    const totalSemanas = parseFloat(document.getElementById('tiempo-evaluacion').value);

    // Motor de Cálculos Matemáticos
    const volumenTotalConsumido = cantidadSemana * totalSemanas;
    const costoHistorico = pAnterior * volumenTotalConsumido;
    const costoActualizado = pActual * volumenTotalConsumido;
    
    const variacionNetaUnidades = pActual - pAnterior;
    const ratioPorcentualInflacion = ((pActual - pAnterior) / pAnterior) * 100;
    const capitalSobregastado = costoActualizado - costoHistorico;

    // Manipulación del DOM para inyectar resultados dinámicamente
    const contenedorResultados = document.getElementById('display-resultados-alimentos');
    contenedorResultados.classList.remove('hidden', 'impacto-critico', 'impacto-alerta', 'impacto-estable');

    // Lógica Avanzada de Clasificación por Gravedad de Inflación
    let rotuloGravedad = "";
    if (ratioPorcentualInflacion >= 30) {
        contenedorResultados.classList.add('impacto-critico'); // Borde Rojo
        rotuloGravedad = "<span class='text-red'>CRÍTICO (ALTA INFLACIÓN EN LA CANASTA)</span>";
    } else if (ratioPorcentualInflacion > 0 && ratioPorcentualInflacion < 30) {
        contenedorResultados.classList.add('impacto-alerta'); // Borde Amarillo
        rotuloGravedad = "<span class='text-yellow'>ATENCIÓN (INCREMENTO MODERADO)</span>";
    } else {
        contenedorResultados.classList.add('impacto-estable'); // Borde Verde
        rotuloGravedad = "<span class='text-green'>ESTABLE / VALOR NORMAL</span>";
    }

    // Inyección de la plantilla HTML enriquecida con íconos
    contenedorResultados.innerHTML = `
        <h4><i class="fa-solid fa-chart-pie"></i> INFORME TÉCNICO DE PÉRDIDA DE PODER ADQUISITIVO</h4>
        <p>• <strong>Ítem Evaluado:</strong> ${itemNombre}</p>
        <p>• <strong>Desviación Unitaria del Precio:</strong> +${variacionNetaUnidades.toFixed(2)} Bs por unidad.</p>
        <p>• <strong>Variación Porcentual:</strong> ${ratioPorcentualInflacion.toFixed(1)}% de incremento.</p>
        <p>• <strong>Proyección Financiera Anterior:</strong> El gasto planeado era de <strong>${costoHistorico.toFixed(2)} Bs</strong>.</p>
        <p>• <strong>Proyección Financiera Actualizada:</strong> El gasto final real es de <strong>${costoActualizado.toFixed(2)} Bs</strong>.</p>
        <hr style="margin:12px 0; border:0; border-top:1px solid rgba(255,255,255,0.1);">
        <p>📊 <strong>ESTADO DE ALERTA ECO-FAMILIAR:</strong> ${rotuloGravedad}</p>
        <p>🚨 <strong>BALANCE NEGATIVO NETO:</strong> Tu presupuesto familiar ha absorbido un sobrecosto imprevisto de <strong>${capitalSobregastado.toFixed(2)} Bs</strong> durante las ${totalSemanas} semanas analizadas.</p>
    `;
}

/**
 * PROCESAMIENTO ALGORÍTMICO DEL ESCENARIO B: TRANSPORTE Y LOGÍSTICA
 */
function ejecutarAnalisisTransporte() {
    const IDs = ['distancia-base', 'distancia-con-desvio', 'costo-operativo-km', 'frecuencia-viajes'];

    if (verificarErroresFormulario(IDs)) {
        alert("ERROR: Por favor introduzca números válidos y coherentes en los parámetros de transporte.");
        return;
    }

    // Captura de datos mediante selectores de ID del DOM
    const dNormal = parseFloat(document.getElementById('distancia-base').value);
    const dDesvio = parseFloat(document.getElementById('distancia-con-desvio').value);
    const tasaKm = parseFloat(document.getElementById('costo-operativo-km').value);
    const viajesPorSemana = parseFloat(document.getElementById('frecuencia-viajes').value);

    // Validación lógica contextualizada
    if (dDesvio < dNormal) {
        alert("Incoherencia de Datos: La distancia con desvío vial no puede ser menor a la de la ruta normal.");
        document.getElementById('distancia-con-desvio').style.borderColor = "#ef4444";
        return;
    }

    // Fórmulas matemáticas aplicadas
    const costoViajeOrdinario = dNormal * tasaKm;
    const costoViajeContingencia = dDesvio * tasaKm;
    const presupuestoSemanalOrdinario = costoViajeOrdinario * viajesPorSemana;
    const presupuestoSemanalContingencia = costoViajeContingencia * viajesPorSemana;
    
    const sobrecostoSemanalNeto = presupuestoSemanalContingencia - presupuestoSemanalOrdinario;
    const proyeccionPerdidaMensual = sobrecostoSemanalNeto * 4; // Factor mensual estándar

    const contenedorResultados = document.getElementById('display-resultados-transporte');
    contenedorResultados.classList.remove('hidden', 'impacto-critico', 'impacto-alerta', 'impacto-estable');

    // Cambiar estilos dinámicamente según la pérdida calculada semanal
    let diagnosticoRuta = "";
    if (sobrecostoSemanalNeto > 50) {
        contenedorResultados.classList.add('impacto-critico'); // Borde Rojo
        diagnósticoRuta = "<span class='text-red'>ALTO IMPACTO ECONÓMICO EN TRANSPORTE</span>";
    } else {
        contenedorResultados.classList.add('impacto-alerta'); // Borde Amarillo
        diagnósticoRuta = "<span class='text-yellow'>IMPACTO MODERADO REORGANIZABLE</span>";
    }

    contenedorResultados.innerHTML = `
        <h4><i class="fa-solid fa-truck-arrow-right"></i> BALANCE ECONÓMICO LOGÍSTICO VIAL</h4>
        <p>• <strong>Costo Unitario Base por Ruta Limpia:</strong> ${costoViajeOrdinario.toFixed(2)} Bs.</p>
        <p>• <strong>Costo Unitario por Ruta con Desvío:</strong> ${costoViajeContingencia.toFixed(2)} Bs.</p>
        <p>• <strong>Gasto Acumulado Semanal sin Alteraciones:</strong> ${presupuestoSemanalOrdinario.toFixed(2)} Bs.</p>
        <p>• <strong>Gasto Acumulado Semanal con Alteraciones:</strong> ${presupuestoSemanalContingencia.toFixed(2)} Bs.</p>
        <hr style="margin:12px 0; border:0; border-top:1px solid rgba(255,255,255,0.1);">
        <p>🛣️ <strong>DIAGNÓSTICO OPERATIVO:</strong> ${diagnósticoRuta}</p>
        <p>💸 <strong>DÉFICIT SEMANAL GENERADO:</strong> +${sobrecostoSemanalNeto.toFixed(2)} Bs.</p>
        <p>📅 <strong>PROYECCIÓN MENSUAL CRÍTICA DE PÉRDIDAS:</strong> El desvío prolongado generará un sobrecosto estimado de <strong>${proyeccionPerdidaMensual.toFixed(2)} Bs al mes</strong>.</p>
    `;
}

/**
 * FUNCIÓN CONTROLADORA DE RESETEO COMPLETO DE LOS COMPONENTES EN PANTALLA
 */
function restablecerPanel(formularioId, resultadoPanelId) {
    // Resetear valores nativos del formulario
    document.getElementById(formularioId).reset();
    
    // Ocultar y limpiar el bloque dinámico del DOM
    const panel = document.getElementById(resultadoPanelId);
    panel.innerHTML = "";
    panel.classList.add('hidden');
    
    // Limpiar estilos residuales de validación errónea en los inputs
    const controlesInput = document.getElementById(formularioId).querySelectorAll('input');
    controlesInput.forEach(elemento => {
        elemento.style.borderColor = "rgba(255, 255, 255, 0.08)";
        elemento.style.boxShadow = "none";
    });
}