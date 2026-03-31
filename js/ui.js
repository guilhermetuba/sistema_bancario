// ================= CLIENTES =================

async function exibirClientes() {
  try {
    const clientes = await obterClientesService();
    renderizarClientes(clientes);
  } catch (erro) {
    console.log(erro);
  }
}

function renderizarClientes(clientes) {
  const tabela = document.querySelector("#lista-clientes");
  tabela.innerHTML = "";

  clientes.forEach((cliente) => {
    const tr = document.createElement("tr");

    const tdNome = document.createElement("td");
    tdNome.innerText = cliente.nome;

    const tdCpf = document.createElement("td");
    tdCpf.innerText = cliente.cpf;

    const tdEmail = document.createElement("td");
    tdEmail.innerText = cliente.email;

    const tdAcoes = document.createElement("td");

    const btnEditar = document.createElement("button");
    btnEditar.classList.add("btn", "btn-primary", "btn-sm", "me-2");
    btnEditar.innerText = "Editar";
    btnEditar.setAttribute("data-id", cliente.id);
    btnEditar.addEventListener("click", preencheFormularioEdicao);

    const btnExcluir = document.createElement("button");
    btnExcluir.classList.add("btn", "btn-danger", "btn-sm");
    btnExcluir.innerText = "Excluir";
    btnExcluir.setAttribute("data-id", cliente.id);
    btnExcluir.addEventListener("click", excluirCliente);

    tdAcoes.append(btnEditar, btnExcluir);

    tr.append(tdNome, tdCpf, tdEmail, tdAcoes);
    tabela.appendChild(tr);
  });
}

async function carregarClientesSelect() {
  const clientes = await obterClientesService();

  const select = document.querySelector("#cliente");
  select.innerHTML = "";

  clientes.forEach((cliente) => {
    const option = document.createElement("option");
    option.value = cliente.id;
    option.innerText = cliente.nome;
    select.appendChild(option);
  });
}

// ================= CONTAS =================

async function exibirContas() {
  const contas = await obterContasService();
  const clientes = await obterClientesService();

  const tabela = document.querySelector("#lista-contas");
  tabela.innerHTML = "";

  contas.forEach((conta) => {
    const cliente = clientes.find(c => c.id == conta.clienteId);

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${conta.numero}</td>
      <td>${cliente ? cliente.nome : "?"}</td>
      <td>${conta.tipo}</td>
      <td>${formatarMoeda(conta.saldo)}</td>
      <td>${conta.status}</td>
      <td>
        <button class="btn btn-warning btn-sm me-2" data-id="${conta.id}">
          Ativar/Inativar conta
        </button>
        <button class="btn btn-danger btn-sm" data-id="${conta.id}">
          Encerrar conta
        </button>
      </td>
    `;

    const btnAlterar = tr.querySelector(".btn-warning");
    btnAlterar.addEventListener("click", alterarStatusConta);

    const btnExcluir = tr.querySelector(".btn-danger");
    btnExcluir.addEventListener("click", excluirConta);

    tabela.appendChild(tr);
  });
}

// ================= TRANSACOES =================

async function exibirTransacoes() {
  const transacoes = await obterTransacoesService();
  const contas = await obterContasService();
  const clientes = await obterClientesService();

  const tabela = document.querySelector("#lista-transacoes");
  tabela.innerHTML = "";

  transacoes.forEach((t) => {
    const conta = contas.find(c => c.id == t.contaId);
    const cliente = clientes.find(c => c.id == conta?.clienteId);

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${t.data}</td>
      <td>${cliente ? cliente.nome : "?"}</td>
      <td>${conta ? conta.numero : "?"}</td>
      <td>${t.tipo}</td>
      <td>${formatarMoeda(t.valor)}</td>
      <td>${formatarMoeda(t.novoSaldo)}</td>
      <td>
     <button class="btn btn-secondary btn-sm" data-id="${t.id}">
     Estornar
    </button>
    </td>
    `;

    const btnEstornar = tr.querySelector(".btn-secondary");
    btnEstornar.addEventListener("click", estornarTransacao);

    tabela.appendChild(tr);
  });
}