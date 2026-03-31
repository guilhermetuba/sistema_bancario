const URL = "http://localhost:3000/clientes";
const URL_CONTAS = "http://localhost:3000/contas";
const URL_TRANSACOES = "http://localhost:3000/transacoes";
const URL_CONFIG = "http://localhost:3000/config";

// ================= CLIENTES =================
async function obterClientesService() {
  const resposta = await fetch(URL);
  return await resposta.json();
}

function obterClientePeloIdService(id) {
  return fetch(`${URL}/${id}`).then((res) => res.json());
}

async function cadastrarClienteService(cliente) {
  const resposta = await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  });
  return await resposta.json();
}

function editarClienteService(cliente) {
  return fetch(`${URL}/${cliente.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  }).then((res) => res.json());
}

function excluirClienteService(id) {
  return fetch(`${URL}/${id}`, {
    method: "DELETE",
  }).then((res) => res.json());
}

// ================= CONTAS =================
async function obterContasService() {
  const res = await fetch(URL_CONTAS);
  return await res.json();
}

function cadastrarContaService(conta) {
  return fetch(URL_CONTAS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(conta),
  }).then((res) => res.json());
}

function excluirContaService(id) {
  return fetch(`${URL_CONTAS}/${id}`, {
    method: "DELETE",
  }).then((res) => res.json());
}

function editarContaService(conta) {
  return fetch(`${URL_CONTAS}/${conta.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(conta),
  }).then((res) => res.json());
}

// ================= TRANSACOES =================
async function obterTransacoesService() {
  const res = await fetch(URL_TRANSACOES);
  return await res.json();
}

function cadastrarTransacaoService(transacao) {
  return fetch(URL_TRANSACOES, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(transacao),
  }).then((res) => res.json());
}

function excluirTransacaoService(id) {
  return fetch(`http://localhost:3000/transacoes/${id}`, {
    method: "DELETE",
  }).then((res) => res.json());
}

// ================= CONFIG =================
async function obterConfigService() {
  const res = await fetch(URL_CONFIG);
  return await res.json();
}

function atualizarConfigService(config) {
  return fetch(`${URL_CONFIG}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(config),
  }).then((res) => res.json());
}