// Esperar a que el DOM cargue
document.addEventListener('DOMContentLoaded', () => {
    
    const form = document.getElementById('contactForm');
    const messageDiv = document.getElementById('formMessage');

    // Manejo del evento submit
    form.addEventListener('submit', function(event) {
        // Prevenir el envío real del formulario
        event.preventDefault();

        // Obtener valores
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const motivo = document.getElementById('motivo').value;

        // Validaciones básicas
        if (nombre === '') {
            alert('Por favor, ingrese su nombre.');
            return;
        }

        if (email === '' || !email.includes('@')) {
            alert('Por favor, ingrese un correo electrónico válido.');
            return;
        }

        if (motivo === '') {
            alert('Por favor, seleccione un motivo de contacto.');
            return;
        }

        // Si todo es correcto
        messageDiv.textContent = `¡Hala Madrid! Gracias ${nombre}, hemos recibido tu solicitud para "${motivo}". Nos pondremos en contacto contigo en ${email}.`;
        messageDiv.style.color = 'green';
        messageDiv.classList.remove('hidden');
        
        // Limpiar formulario
        form.reset();
    });

    // Pequeña interactividad extra: Cambiar color de filas de tabla al click
    const tableRows = document.querySelectorAll('tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('click', () => {
            row.style.backgroundColor = '#febe10'; // Color dorado al hacer click
            setTimeout(() => {
                row.style.backgroundColor = ''; // Volver al original
            }, 500);
        });
    });
});