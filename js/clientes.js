const clientes = [
    "Ana",
    "María",
    "Pedro",
    "Luis"
];

function saludar() {
    document.getElementById("mensaje").innerHTML =
        "Clientes registrados: " + clientes.join(", ");
}

console.log("Módulo de clientes cargado");