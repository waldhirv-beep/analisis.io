// Menú para celular
const menuIcono = document.getElementById('menuIcono');
const enlaces = document.getElementById('enlaces');

menuIcono.addEventListener('click', () => {
    enlaces.classList.toggle('activo');
});

// Cerrar menú al hacer clic en una opción
document.querySelectorAll('.enlaces a').forEach(opcion => {
    opcion.addEventListener('click', () => {
        enlaces.classList.remove('activo');
    });
});

// Función del formulario de reserva
const formulario = document.getElementById('formularioReserva');

formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que se recargue la página
    alert('✅ Reserva enviada correctamente. ¡Gracias!');
    formulario.reset(); // Limpia los campos
});