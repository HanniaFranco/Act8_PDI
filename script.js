/* Cambiar fondo despues de cargar */

setTimeout(()=>{
document.body.style.backgroundColor="#f2ffd9";
},2000);

/* Opacidad */

function toggleOpacity() {
document.querySelector(".box-opacity").classList.toggle("active");
}

/* Función de mover */

function move(img) {
    img.classList.toggle("move");
}

/* Función de escalar */

function imgScale(img) {
    img.classList.toggle("big");
}


/* Validación del formulario */

function validate(e) {
    e.preventDefault();

    let user = document.getElementById("usuario");
    let pass = document.getElementById("password");
    let button = document.getElementById("btnSend");

    // Expresión para validar correo
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let valid = true;

    // Validar usuario como correo
    if (!emailRegex.test(user.value)) {
        user.classList.add("error");
        valid = false;
    }

    // Validar contraseña (mínimo 6 caracteres)
    if (pass.value.length < 6) {
        pass.classList.add("error");
        valid = false;
    }

    // Quitar error después de un tiempo
    setTimeout(() => {
        user.classList.remove("error");
        pass.classList.remove("error");
    }, 600);

    // Si todo es válido, animar botón
    if (valid) {
        button.classList.add("animate");
        setTimeout(() => {
            button.classList.remove("animate");
        }, 700); // Repite la animación
    }
}