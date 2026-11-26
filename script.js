// 1. CAPTURA DOS ELEMENTOS DO DOM
const form = document.getElementById("formulario-personagem");
const campoNome = document.getElementById("campo-nome");
const mensagemStatus = document.getElementById("mensagem-status");
const campoLogradouro = document.getElementById("campo-logradouro");
const campoKi = document.getElementById("campo-Ki");
const campoMaxKi = document.getElementById("campo-MaxKi");
const campoRace = document.getElementById("campo-race");
const campoAffiliation = document.getElementById("campo-affiliation");
const campoId = document.getElementById("campo-id");
const fotoPersonagem = document.getElementById("foto-personagem");
const botaoBuscar = document.getElementById("botao-buscar");
const botaoConcluir = document.getElementById("botao-concluir");
let personagemConsultado = false;

async function buscarPersonagem() {
  mensagemStatus.textContent = "";
  mensagemStatus.className = "mensagem";

  const nome = campoNome.value.trim();
  if (!nome) {
    exibirMensagem("Informe o nome de um personagem.", "erro");
    limparCamposPersonagem();
    personagemConsultado = false;
    return;
  }

  personagemConsultado = false;
  limparCamposPersonagem();
  const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nome)}`;

  try {
    exibirMensagem("Consultando personagem nos servidores...", "carregando");
    const resposta = await fetch(url);
    if (!resposta.ok) {
      throw new Error(`A API respondeu com status ${resposta.status}.`);
    }

    const dados = await resposta.json();
    const personagem = Array.isArray(dados) ? dados[0] : dados;

    if (!personagem) {
      exibirMensagem("Personagem não encontrado na base de dados.", "erro");
      limparCamposPersonagem();
      return;
    }

    campoNome.value = personagem.name || nome;
    campoLogradouro.value = personagem.description || "Não informado";
    campoKi.value = personagem.ki || "Não informado";
    campoMaxKi.value = personagem.maxKi || "Não informado";
    campoRace.value = personagem.race || "Não informado";
    campoAffiliation.value = personagem.affiliation || "Não informado";
    campoId.value = personagem.id || "";
    if (personagem.image) {
      fotoPersonagem.src = personagem.image;
      fotoPersonagem.alt = `Foto de ${personagem.name || nome}`;
      fotoPersonagem.hidden = false;
    } else {
      limparFotoPersonagem();
    }
    personagemConsultado = true;
    mensagemStatus.textContent = "";
  } catch (erro) {
    console.error("Falha de conexão com a API:", erro);
    exibirMensagem(
      "Falha de conexão ao buscar o personagem. Verifique sua rede.",
      "erro",
    );
    limparCamposPersonagem();
    personagemConsultado = false;
  }
}

botaoBuscar.addEventListener("click", buscarPersonagem);

campoNome.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    evento.preventDefault();
    buscarPersonagem();
  }
});

botaoConcluir.addEventListener("click", () => {
  if (!form.reportValidity()) {
    return;
  }

  if (!personagemConsultado) {
    exibirMensagem(
      "Busque um personagem válido antes de concluir a busca.",
      "erro",
    );
    campoNome.focus();
    return;
  }

  exibirMensagem("Busca concluída com sucesso.", "sucesso");
});

function limparCamposPersonagem() {
  campoLogradouro.value = "";
  campoKi.value = "";
  campoMaxKi.value = "";
  campoRace.value = "";
  campoAffiliation.value = "";
  campoId.value = "";
  limparFotoPersonagem();
}

function limparFotoPersonagem() {
  fotoPersonagem.src = "";
  fotoPersonagem.alt = "Foto do personagem";
  fotoPersonagem.hidden = true;
}

function exibirMensagem(texto, tipo) {
  mensagemStatus.textContent = texto;
  mensagemStatus.className = `mensagem ${tipo}`;
}