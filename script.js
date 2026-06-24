function mostrarMensaje() {
    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    
    if (nombre && email) {
        document.getElementById("mensaje").innerHTML = 
            `<div class="alert alert-success">¡Gracias ${nombre}! Hemos recibido tu información.</div>`;
    } else {
        document.getElementById("mensaje").innerHTML = 
            `<div class="alert alert-danger">Por favor completa todos los campos.</div>`;
    }
}
