const chave = "ecobairroUsuarios";

const formulario = document.getElementById("formulario-usuario");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoPesquisa = document.getElementById("pesquisa");
const lista = document.getElementById("lista-usuarios");
const mensagem = document.getElementById("mensagem");

// Recupera os registros salvos neste navegador.
const dadosSalvos = JSON.parse(localStorage.getItem(chave));
let usuarios = dadosSalvos ? dadosSalvos.usuarios : [];
let proximoId = 1;

// Evita repetir IDs depois de recarregar a página.
usuarios.forEach(function (usuario) {
    if (usuario.id >= proximoId) {
        proximoId = usuario.id + 1;
    }
});

function salvarUsuarios() {
    localStorage.setItem(chave, JSON.stringify({
        usuarios: usuarios
    }));
}

function mostrarUsuarios() {
    const pesquisa = campoPesquisa.value.trim().toLowerCase();

    const encontrados = usuarios.filter(function (usuario) {
        return usuario.nome.toLowerCase().includes(pesquisa);
    });

    lista.textContent = "";

    encontrados.forEach(function (usuario) {
        const item = document.createElement("li");
        const texto = document.createElement("span");
        const botao = document.createElement("button");

        texto.textContent =
            usuario.data + " — " + usuario.nome + " — " + usuario.email;

        botao.textContent = "Excluir";
        botao.type = "button";
        botao.className = "botao-excluir";

        botao.addEventListener("click", function () {
            excluirUsuario(usuario.id);
        });

        item.appendChild(texto);
        item.appendChild(botao);
        lista.appendChild(item);
    });

    if (usuarios.length === 0) {
        mensagem.textContent = "Nenhum usuário cadastrado.";
    } else if (encontrados.length === 0) {
        mensagem.textContent = "Nenhum usuário encontrado nessa pesquisa.";
    } else {
        mensagem.textContent = "Registros exibidos: " + encontrados.length;
    }
}

function limparCampos() {
    formulario.reset();
    campoNome.focus();
}

function cadastrarUsuario(evento) {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();

    if (nome === "" || email === "") {
        alert("Preencha o nome e o e-mail.");
        return;
    }

    const usuario = {
        id: proximoId++,
        nome: nome,
        email: email,
        data: new Date().toLocaleString("pt-BR")
    };

    usuarios.push(usuario);
    salvarUsuarios();
    limparCampos();

    campoPesquisa.value = "";
    mostrarUsuarios();
}

function excluirUsuario(id) {
    if (!confirm("Deseja excluir este usuário?")) {
        return;
    }

    usuarios = usuarios.filter(function (usuario) {
        return usuario.id !== id;
    });

    salvarUsuarios();
    mostrarUsuarios();
}

function excluirTodos() {
    if (usuarios.length === 0) {
        alert("Não há usuários cadastrados para excluir.");
        return;
    }

    if (!confirm("Deseja excluir TODOS os usuários cadastrados?")) {
        return;
    }

    usuarios = [];
    localStorage.removeItem(chave);

    campoPesquisa.value = "";
    mostrarUsuarios();
}

// Liga os eventos da página às funções.
formulario.addEventListener("submit", cadastrarUsuario);

document.getElementById("limpar-campos")
    .addEventListener("click", limparCampos);

document.getElementById("pesquisar")
    .addEventListener("click", mostrarUsuarios);

campoPesquisa.addEventListener("input", mostrarUsuarios);

document.getElementById("excluir-todos")
    .addEventListener("click", excluirTodos);

// Mostra os registros ao abrir a página.
mostrarUsuarios();


