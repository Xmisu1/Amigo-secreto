// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function adicionarAmigo() {
    const input = document.getElementById('input-amigo');
    const nombre = input.value.trim();
    const alerta = document.getElementById('alerta-amigo');
    if (nombre === "") {
        alerta.textContent = "Por favor, inserte un nombre.";
        alerta.style.display = "block";
    } else {
        alerta.style.display = "none";
        amigos.push(nombre);
        input.value = "";
        mostrarLista();
    }
}

function mostrarLista() {
    const lista = document.getElementById('lista-amigos');
    lista.innerHTML = "";
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    const alerta = document.getElementById('alerta-amigo');
    const resultado = document.getElementById('resultado-sorteo');
    if (amigos.length === 0) {
        alerta.textContent = "No hay amigos para sortear.";
        alerta.style.display = "block";
        resultado.innerHTML = "";
    } else {
        alerta.style.display = "none";
        const indice = Math.floor(Math.random() * amigos.length);
        resultado.innerHTML = `Amigo sorteado: <strong>${amigos[indice]}</strong>`;
    }
}

document.getElementById('input-amigo').addEventListener('input', function() {
    const boton = document.querySelector('.button-add');
    if (this.value.trim() !== "") {
        boton.style.backgroundColor = "#fe652b";
        boton.style.color = "#fff";
    } else {
        boton.style.backgroundColor = "";
        boton.style.color = "";
    }
});