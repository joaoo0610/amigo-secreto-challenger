//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

function adicionarAmigo() {
    let input = document.querySelector('#amigo');
    let nome = input.value.trim();

    if (nome == "") {
        alert("Digite um nome válido.");
        return;
    }

    amigos.push(nome);
    input.value = "";
    atualizarLista();
}

function atualizarLista() {
    let lista = document.querySelector('#listaAmigos');
    lista.innerHTML = "";

    amigos.forEach((amigo, index) => {
        let li = document.createElement('li');
        li.textContent = `${amigo}`;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Adicione pelo menos dois amigos para sortear.");
        return;
    }

    let sorteado = amigos[Math.floor(Math.random() * amigos.length)];
    let resultado = document.querySelector('#resultado');
    resultado.innerHTML = `<li>🎉 O amigo secreto é: <strong>${sorteado}</strong> 🎁</li>`;
}