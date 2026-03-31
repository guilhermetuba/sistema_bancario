function validarCliente(nome, cpf, email) {
  if (nome === "" || cpf === "" || email === "") {
    alert("Preencha todos os campos!");
    return false;
  }

  if (!email.includes("@")) {
    alert("Email inválido!");
    return false;
  }

  return true;
}

function validarConta(numero, clienteId) {
  if (numero === "" || clienteId === "") {
    alert("Número da conta e cliente são obrigatórios!");
    return false;
  }

  return true;
}

function validarTransacao(numero, valor) {
  if (numero.trim() === "") {
    alert("Informe o número da conta!");
    return false;
  }

  if (isNaN(valor) || valor <= 0) {
    alert("Informe um valor válido maior que zero!");
    return false;
  }

  return true;
}

function formatarMoeda(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}