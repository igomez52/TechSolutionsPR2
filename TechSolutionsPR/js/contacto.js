const formulario = document.getElementById('formulario-contacto');
const telefono = document.getElementById('telefono');

telefono.addEventListener('input', function () {
    const digitos = this.value.replace(/\D/g, '').slice(0, 10);

    if (digitos.length <= 3) {
        this.value = digitos.length ? `(${digitos}` : '';
    } else if (digitos.length <= 10) {
        this.value = `(${digitos.slice(0, 3)})${digitos.slice(3)}`;
    }
});

formulario.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const telefonoValue = telefono.value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    const asunto = encodeURIComponent(`Solicitud de contacto de ${nombre}`);
    const cuerpo = encodeURIComponent(
        `Nombre: ${nombre}\n` +
        `Correo electrónico: ${correo}\n` +
        `Teléfono: ${telefonoValue}\n\n` +
        `Mensaje:\n${mensaje}`
    );

    window.location.href = `mailto:imgomez8@gmail.com?subject=${asunto}&body=${cuerpo}`;
});
