// ================= CLIENTES =================
const formCliente = document.querySelector("#form-cliente");

if (formCliente) {
  const campoNome = document.querySelector("#nome");
  const campoCpf = document.querySelector("#cpf");
  const campoEmail = document.querySelector("#email");
  const campoId = document.querySelector("#id");

  exibirClientes();

  formCliente.addEventListener("submit", (event) => {
    event.preventDefault();

    const action = formCliente.dataset.action;

    const nome = campoNome.value;
    const cpf = campoCpf.value;
    const email = campoEmail.value;
    const id = campoId.value;

    if (!validarCliente(nome, cpf, email)) return;

    if (action === "editar") {
      editarCliente({ id, nome, cpf, email });
    } else {
      salvarCliente({ nome, cpf, email });
    }
  });

  async function salvarCliente(cliente) {
    await cadastrarClienteService(cliente);
    formCliente.reset();
    exibirClientes();
  }

  window.preencheFormularioEdicao = function (event) {
    const id = event.target.dataset.id;

    obterClientePeloIdService(id).then((cliente) => {
      campoNome.value = cliente.nome;
      campoCpf.value = cliente.cpf;
      campoEmail.value = cliente.email;
      campoId.value = cliente.id;

      formCliente.setAttribute("data-action", "editar");
    });
  };

  function editarCliente(clienteEditado) {
    editarClienteService(clienteEditado).then(() => {
      formCliente.setAttribute("data-action", "salvar");
      formCliente.reset();
      exibirClientes();
    });
  }

  window.excluirCliente = function (event) {
    const confirmar = confirm("Deseja excluir este cliente?");
    if (!confirmar) return;

    const id = event.target.dataset.id;

    excluirClienteService(id).then(() => {
      exibirClientes();
    });
  };
}

// ================= CONTAS =================
const formConta = document.querySelector("#form-conta");

if (formConta) {
  const campoNumero = document.querySelector("#numero");
  const campoCliente = document.querySelector("#cliente");
  const campoTipo = document.querySelector("#tipo");

  carregarClientesSelect();
  exibirContas();

formConta.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!campoCliente.value) {
  alert("Selecione um cliente!");
  return;
}
  const config = await obterConfigService();

  const novoNumero = config.ultimoNumeroConta + 1;

  await atualizarConfigService({
    ...config,
    ultimoNumeroConta: novoNumero,
  });

  const conta = {
    numero: novoNumero,
    clienteId: campoCliente.value,
    tipo: campoTipo.value,
    saldo: 0,
    status: "Ativa",
  };

  await cadastrarContaService(conta);

  formConta.reset();
  exibirContas();
});

  window.excluirConta = function (event) {
    const id = event.target.dataset.id;

    excluirContaService(id).then(() => {
      exibirContas();
    });
  };
}

window.alterarStatusConta = function (event) {
  const id = event.target.dataset.id;

  obterContasService().then((contas) => {
    const conta = contas.find((c) => c.id == id);

    if (!conta) return;

    const novoStatus = conta.status === "Ativa" ? "Inativa" : "Ativa";

    const contaAtualizada = {
      ...conta,
      status: novoStatus,
    };

    editarContaService(contaAtualizada).then(() => {
      exibirContas();
    });
  });
};

// ================= TRANSACOES =================

const formTransacao = document.querySelector("#form-transacao");

if (formTransacao) {
  const campoNumero = document.querySelector("#numero-conta");
  const campoValor = document.querySelector("#valor");
  const campoTipo = document.querySelector("#tipo-transacao");

  exibirTransacoes();

formTransacao.addEventListener("submit", async (e) => {
  e.preventDefault();

  const numero = campoNumero.value;
  const valorInput = campoValor.value.replace(",", ".");
  const valor = Number(valorInput);
  const tipo = campoTipo.value;

  if (!validarTransacao(numero, valor)) return;

  const contas = await obterContasService();

  const conta = contas.find(c => c.numero == numero);

  if (!conta) {
    alert("Conta não encontrada!");
    return;
  }

  if (conta.status === "Inativa") {
  alert("Conta Inativa!");
  return;
}

const saldo = Number(conta.saldo.toFixed(2));
const valorFormatado = Number(valor.toFixed(2));

if (tipo === "Saque" && saldo < valorFormatado) {
  alert("Saldo insuficiente!");
  return;
}

    let novoSaldo =
    tipo === "Deposito"
    ? saldo + valorFormatado
    : saldo - valorFormatado;

  await editarContaService({
    ...conta,
    saldo: novoSaldo,
  });

  await cadastrarTransacaoService({
    contaId: conta.id,
    tipo,
    valor,
    novoSaldo,
    data: new Date().toLocaleDateString(),
  });

  formTransacao.reset();
  exibirTransacoes();
});
}

window.estornarTransacao = async function (event) {
  const id = event.target.dataset.id;

  const confirmar = confirm("Deseja estornar esta transação?");
  if (!confirmar) return;

  const transacoes = await obterTransacoesService();
  const contas = await obterContasService();

  const transacao = transacoes.find(t => t.id == id);
  if (!transacao) return;

  const conta = contas.find(c => c.id == transacao.contaId);
  if (!conta) return;

  let saldoCorrigido;

  if (transacao.tipo === "Deposito") {
    saldoCorrigido = conta.saldo - transacao.valor;
  } else {
    saldoCorrigido = conta.saldo + transacao.valor;
  }

  if (saldoCorrigido < 0) {
    alert("Saldo insuficiente para o estorno!");
    return;
  }

  if (Math.abs(saldoCorrigido) < 0.01) {
    saldoCorrigido = 0;
  }

  saldoCorrigido = Number(saldoCorrigido.toFixed(2));

  await editarContaService({
    ...conta,
    saldo: saldoCorrigido,
  });

  await excluirTransacaoService(id);

  exibirTransacoes();
};