let contador = document.getElementById("contador");
let numero = 0;

if (contador) {
    let intervalo = setInterval(() => {
        numero += 10;
        contador.textContent = numero;

        if (numero >= 500) {
            clearInterval(intervalo);
        }
    }, 40);
}

const tarjetas = document.querySelectorAll(".card-servicio");

const observer = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("opacity-100", "translate-y-0");
            entrada.target.classList.remove("opacity-0", "translate-y-10");
        }
    });
});

tarjetas.forEach(tarjeta => observer.observe(tarjeta));

function responder(opcion) {
    let respuesta = document.getElementById("respuestaBot");

    if (opcion === "hola") {
        respuesta.textContent = "Hola, bienvenido a TechSupport Cloud.";
    }

    if (opcion === "servicios") {
        respuesta.textContent = "Ofrecemos mantenimiento, reparación de laptops, instalación de software, redes y soporte remoto.";
    }

    if (opcion === "horarios") {
        respuesta.textContent = "Atendemos de lunes a sábado de 8:00 a.m. a 6:00 p.m.";
    }

    if (opcion === "contacto") {
        respuesta.textContent = "Puedes comunicarte mediante el formulario de contacto.";
    }

    if (opcion === "soporte") {
        respuesta.textContent = "Brindamos soporte remoto mediante conexión segura.";
    }
}