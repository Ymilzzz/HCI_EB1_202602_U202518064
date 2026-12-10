/* =========================================================
   SIMULACIÓN DE IA Y ESTADOS DE INTERFAZ - RUTA FÁCIL
   ========================================================= */

// --- FUNCIONES COMPARTIDAS ---
function toggleMascotHelp() {
  const bubble = document.getElementById('mascot-bubble');
  if (bubble) {
    bubble.classList.toggle('hidden');
  }
}

// --- PANTALLA 1: MIS RUTAS ---
function toggleRutaDato() {
  const dato = document.getElementById('ia-route-data');
  if (dato) {
    dato.classList.toggle('hidden');
  }
}

function ocultarSugerencia() {
  const card = document.getElementById('ia-suggestion-card');
  if (card) {
    card.classList.add('hidden');
  }
}

function desactivarSugerencias() {
  const card = document.getElementById('ia-suggestion-card');
  if (card) {
    card.innerHTML = '<p style="font-size:0.85rem;">Sugerencias de IA desactivadas. Puedes reactivarlas al recargar la página.</p>';
  }
}

function elegirRuta(nombreRuta) {
  const box = document.getElementById('route-feedback');
  const text = document.getElementById('route-feedback-text');
  if (box && text) {
    text.textContent = 'Ruta elegida: ' + nombreRuta;
    box.classList.remove('hidden');
  }
}

function cancelarRuta() {
  const box = document.getElementById('route-feedback');
  if (box) {
    box.classList.add('hidden');
  }
}

// --- PANTALLA 2: CONSULTA DE SALDO Y RECARGA ---
function activarConsultaIA() {
  const chatBox = document.getElementById('chat-consultante');
  const saldoTexto = document.getElementById('saldo-aleatorio-texto');
  if (chatBox && saldoTexto) {
    // Genera un saldo aleatorio entre S/ 2.50 y S/ 45.50
    const saldoAleatorio = (Math.random() * 43 + 2.5).toFixed(2);
    saldoTexto.textContent = 'CUENTAS CON ESTE SALDO: S/ ' + saldoAleatorio;
    chatBox.classList.remove('hidden');
  }
}

function mostrarSaldoRapido() {
  activarConsultaIA();
}

function iniciarRecarga() {
  const confirmBox = document.getElementById('recarga-confirm-box');
  if (confirmBox) {
    confirmBox.classList.remove('hidden');
  }
}

function confirmarRecarga() {
  const confirmBox = document.getElementById('recarga-confirm-box');
  if (confirmBox) {
    confirmBox.innerHTML = '<p style="color:#006600; font-weight:bold;">✅ ¡Recarga de S/ 10.00 exitosa!</p>';
  }
}

function cancelarRecarga() {
  const confirmBox = document.getElementById('recarga-confirm-box');
  if (confirmBox) {
    confirmBox.classList.add('hidden');
  }
}

function abrirChatAyudante() {
  const status = document.getElementById('ayudante-status');
  if (status) {
    status.classList.remove('hidden');
  }
}

// --- PANTALLA 3: TUTORIAL Y ASISTENTE DE VOZ ---
let pasoActual = 1;
const totalPasos = 4;
const instruccionesPasos = [
  'Toca Iniciar sesión si ya tienes cuenta, o Crear Cuenta si es tu primera vez.',
  'Selecciona tu destino o estación de tren usando botones grandes.',
  'Revisa el saldo de tu tarjeta Metropolitano antes de salir de casa.',
  'Usa el botón amarillo de voz si necesitas que te guiemos hablando.'
];

function cambiarPaso(direccion) {
  pasoActual += direccion;
  if (pasoActual < 1) pasoActual = 1;
  if (pasoActual > totalPasos) pasoActual = totalPasos;

  const label = document.getElementById('step-label');
  const bar = document.getElementById('step-bar');
  const desc = document.getElementById('step-instruction');

  if (label && bar && desc) {
    label.textContent = 'Paso ' + pasoActual + ' de ' + totalPasos;
    bar.style.width = (pasoActual * 25) + '%';
    desc.textContent = instruccionesPasos[pasoActual - 1];
  }
}

function seleccionarAcceso(tipo) {
  const desc = document.getElementById('step-instruction');
  if (desc) {
    desc.textContent = 'Has seleccionado: ' + tipo + '. Pulsa "Siguiente" para continuar.';
  }
}

function pedirAyudaTutorial() {
  const desc = document.getElementById('step-instruction');
  if (desc) {
    desc.textContent = '🙋 Ayuda activada: Un guía te acompañará en el ' + document.getElementById('step-label').textContent + '.';
  }
}

function activarVozAsistente() {
  const panel = document.getElementById('voice-panel');
  const btnMic = document.getElementById('btn-mic');
  if (panel && btnMic) {
    panel.classList.remove('hidden');
    btnMic.textContent = '🎙️ Asistente de voz activo';
  }
}

function apagarVozAsistente() {
  const panel = document.getElementById('voice-panel');
  const btnMic = document.getElementById('btn-mic');
  const feedback = document.getElementById('activity-feedback');
  if (panel && btnMic) {
    panel.classList.add('hidden');
    btnMic.textContent = '🎤 Habla con el asistente';
    if (feedback) feedback.classList.add('hidden');
  }
}

function ejecutarActividad(actividad) {
  const feedback = document.getElementById('activity-feedback');
  if (feedback) {
    feedback.textContent = 'Iniciando: ' + actividad + '...';
    feedback.classList.remove('hidden');
  }
}