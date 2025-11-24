function sumar() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    document.getElementById("resultado").innerText = n1 + n2;
}

function restar() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    document.getElementById("resultado").innerText = n1 - n2;
}

function multiplicar() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    document.getElementById("resultado").innerText = n1 * n2;
}

function dividir() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);

    if (n2 === 0) {
        document.getElementById("resultado").innerText = "Error: división por 0";
    } else {
        document.getElementById("resultado").innerText = n1 / n2;
    }
}

// --- Función para mostrar nombre ---

function mostrarNombre() {
    const nombre = document.getElementById("nombre").value;
    document.getElementById("nombreSalida").innerText = nombre;
}

// --- Función para calcular edad ---

function calcularEdad() {
    const anio = parseInt(document.getElementById("anio").value);
    const añoActual = new Date().getFullYear();
    const edad = añoActual - anio;

    document.getElementById("edadSalida").innerText = edad;
}