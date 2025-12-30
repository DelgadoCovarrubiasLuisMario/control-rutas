// Gestión de pestañas
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        
        // Remover clase active de todos los botones y contenidos
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Agregar clase active al botón y contenido seleccionado
        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// Función para generar folio único
function generarFolio() {
    const cargas = obtenerCargas();
    const numero = cargas.length + 1;
    return `CR-${String(numero).padStart(4, '0')}`;
}

// Función para obtener todas las cargas del localStorage
function obtenerCargas() {
    const cargas = localStorage.getItem('cargas');
    return cargas ? JSON.parse(cargas) : [];
}

// Función para guardar cargas en localStorage
function guardarCargas(cargas) {
    localStorage.setItem('cargas', JSON.stringify(cargas));
}

// Función para obtener nombre completo del estado
function obtenerNombreEstado(codigo) {
    const estados = {
        'AL': 'Alabama', 'AK': 'Alaska', 'AZ': 'Arizona', 'AR': 'Arkansas',
        'CA': 'California', 'CO': 'Colorado', 'CT': 'Connecticut', 'DE': 'Delaware',
        'FL': 'Florida', 'GA': 'Georgia', 'ID': 'Idaho', 'IL': 'Illinois',
        'IN': 'Indiana', 'IA': 'Iowa', 'KS': 'Kansas', 'KY': 'Kentucky',
        'LA': 'Louisiana', 'ME': 'Maine', 'MD': 'Maryland', 'MA': 'Massachusetts',
        'MI': 'Michigan', 'MN': 'Minnesota', 'MS': 'Mississippi', 'MO': 'Missouri',
        'MT': 'Montana', 'NE': 'Nebraska', 'NV': 'Nevada', 'NH': 'New Hampshire',
        'NJ': 'New Jersey', 'NM': 'New Mexico', 'NY': 'New York', 'NC': 'North Carolina',
        'ND': 'North Dakota', 'OH': 'Ohio', 'OK': 'Oklahoma', 'OR': 'Oregon',
        'PA': 'Pennsylvania', 'RI': 'Rhode Island', 'SC': 'South Carolina', 'SD': 'South Dakota',
        'TN': 'Tennessee', 'TX': 'Texas', 'UT': 'Utah', 'VT': 'Vermont',
        'VA': 'Virginia', 'WA': 'Washington', 'WV': 'West Virginia', 'WI': 'Wisconsin',
        'WY': 'Wyoming'
    };
    return estados[codigo] || codigo;
}

// Función para formatear fecha
function formatearFecha(fechaISO) {
    const fecha = new Date(fechaISO);
    const opciones = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    };
    return fecha.toLocaleString('es-MX', opciones);
}

// Manejo del formulario de registro
document.getElementById('formCarga').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const carga = {
        folio: generarFolio(),
        tipoVehiculo: document.getElementById('tipoVehiculo').value,
        salida: document.getElementById('salida').value,
        destino: document.getElementById('destino').value,
        carga: document.getElementById('carga').value,
        fechaSalida: document.getElementById('fechaSalida').value,
        fechaLlegada: document.getElementById('fechaLlegada').value,
        fechaRegistro: new Date().toISOString()
    };
    
    // Validar que la fecha de llegada sea posterior a la de salida
    if (new Date(carga.fechaLlegada) <= new Date(carga.fechaSalida)) {
        alert('La fecha de llegada debe ser posterior a la fecha de salida');
        return;
    }
    
    // Guardar la carga
    const cargas = obtenerCargas();
    cargas.push(carga);
    guardarCargas(cargas);
    
    // Mostrar mensaje de éxito
    const mensajeExito = document.getElementById('mensajeExito');
    mensajeExito.textContent = `✅ Carga registrada exitosamente. Folio: ${carga.folio}`;
    mensajeExito.style.display = 'block';
    
    // Limpiar formulario
    document.getElementById('formCarga').reset();
    
    // Ocultar mensaje después de 5 segundos
    setTimeout(() => {
        mensajeExito.style.display = 'none';
    }, 5000);
});

// Manejo de la búsqueda
document.getElementById('btnBuscar').addEventListener('click', buscarCarga);
document.getElementById('folioBusqueda').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        buscarCarga();
    }
});

function buscarCarga() {
    const folio = document.getElementById('folioBusqueda').value.trim().toUpperCase();
    const resultadoConsulta = document.getElementById('resultadoConsulta');
    const detallesCarga = document.getElementById('detallesCarga');
    const mensajeError = document.getElementById('mensajeError');
    
    // Ocultar mensajes anteriores
    resultadoConsulta.style.display = 'none';
    mensajeError.style.display = 'none';
    
    if (!folio) {
        mensajeError.textContent = 'Por favor, ingrese un folio para buscar';
        mensajeError.style.display = 'block';
        return;
    }
    
    // Buscar la carga
    const cargas = obtenerCargas();
    const carga = cargas.find(c => c.folio.toUpperCase() === folio);
    
    if (!carga) {
        mensajeError.textContent = `No se encontró ninguna carga con el folio: ${folio}`;
        mensajeError.style.display = 'block';
        return;
    }
    
    // Mostrar los detalles
    detallesCarga.innerHTML = `
        <div class="folio-badge">${carga.folio}</div>
        <div class="detalle-item">
            <div class="detalle-label">Tipo de Vehículo:</div>
            <div class="detalle-valor">${carga.tipoVehiculo}</div>
        </div>
        <div class="detalle-item">
            <div class="detalle-label">Ruta:</div>
            <div class="detalle-valor">${obtenerNombreEstado(carga.salida)} → ${obtenerNombreEstado(carga.destino)}</div>
        </div>
        <div class="detalle-item">
            <div class="detalle-label">Tipo de Carga:</div>
            <div class="detalle-valor">${carga.carga}</div>
        </div>
        <div class="detalle-item">
            <div class="detalle-label">Fecha y Hora de Salida:</div>
            <div class="detalle-valor">${formatearFecha(carga.fechaSalida)}</div>
        </div>
        <div class="detalle-item">
            <div class="detalle-label">Fecha y Hora Estimada de Llegada:</div>
            <div class="detalle-valor">${formatearFecha(carga.fechaLlegada)}</div>
        </div>
        <div class="detalle-item">
            <div class="detalle-label">Fecha de Registro:</div>
            <div class="detalle-valor">${formatearFecha(carga.fechaRegistro)}</div>
        </div>
    `;
    
    resultadoConsulta.style.display = 'block';
}

