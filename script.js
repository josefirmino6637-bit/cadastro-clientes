"use strict";

var CHAVE = "cadastro-clientes-v1";

function hojeISO() {
  return new Date().toISOString().slice(0, 10);
}

function diasAtrasISO(dias) {
  var data = new Date();
  data.setDate(data.getDate() - dias);
  return data.toISOString().slice(0, 10);
}

function dadosExemplo() {
  return [
    {
      id: 1,
      nome: "Maria Silva (exemplo)",
      telefone: "(11) 90000-0001",
      email: "maria.silva@exemplo.com",
      cidade: "São Paulo - Jardim Felicidade",
      tipo: "pessoa",
      status: "ativo",
      observacoes: "Cliente fictícia para demonstração.",
      dataCadastro: hojeISO()
    },
    {
      id: 2,
      nome: "João Pereira (exemplo)",
      telefone: "(11) 90000-0002",
      email: "joao.pereira@exemplo.com",
      cidade: "Guarulhos - Centro",
      tipo: "pessoa",
      status: "ativo",
      observacoes: "",
      dataCadastro: diasAtrasISO(3)
    },
    {
      id: 3,
      nome: "Padaria Pão Dourado (exemplo)",
      telefone: "(11) 90000-0003",
      email: "contato@paodourado.exemplo.com",
      cidade: "São Paulo - Jaçanã",
      tipo: "empresa",
      status: "ativo",
      observacoes: "Empresa fictícia para demonstração.",
      dataCadastro: diasAtrasISO(10)
    },
    {
      id: 4,
      nome: "Ana Costa (exemplo)",
      telefone: "(11) 90000-0004",
      email: "",
      cidade: "Guarulhos - Vila Galvão",
      tipo: "pessoa",
      status: "inativo",
      observacoes: "",
      dataCadastro: diasAtrasISO(45)
    },
    {
      id: 5,
      nome: "Oficina Boa Praça (exemplo)",
      telefone: "(11) 90000-0005",
      email: "oficina@boapraca.exemplo.com",
      cidade: "São Paulo - Tremembé",
      tipo: "empresa",
      status: "ativo",
      observacoes: "",
      dataCadastro: diasAtrasISO(60)
    },
    {
      id: 6,
      nome: "Carlos Souza (exemplo)",
      telefone: "(11) 90000-0006",
      email: "carlos.souza@exemplo.com",
      cidade: "Mairiporã - Centro",
      tipo: "pessoa",
      status: "ativo",
      observacoes: "",
      dataCadastro: diasAtrasISO(90)
    }
  ];
}

function carregar() {
  try {
    var salvo = localStorage.getItem(CHAVE);
    if (salvo) {
      var lista = JSON.parse(salvo);
      if (Array.isArray(lista)) {
        return lista;
      }
    }
  } catch (erro) {
    // Se o navegador bloquear o localStorage, usa os dados de exemplo.
  }
  return dadosExemplo();
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(clientes));
  } catch (erro) {
    // Sem localStorage, os dados ficam só nesta sessão.
  }
}

function semAcento(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function formatarData(iso) {
  if (!iso) {
    return "-";
  }
  var partes = iso.split("-");
  if (partes.length !== 3) {
    return iso;
  }
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function escaparHtml(texto) {
  return String(texto || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

var clientes = carregar();
var idEditando = null;

var el = {};
[
  "totalClientes", "clientesAtivos", "novosMes",
  "btnAbrirCadastro", "blocoFormulario", "tituloFormulario", "formCliente",
  "nome", "telefone", "email", "cidade", "tipo", "observacoes",
  "btnSalvar", "btnCancelar",
  "busca", "filtroTipo", "filtroStatus", "contador",
  "listaClientes", "mensagemVazia", "btnExportar", "btnRestaurar"
].forEach(function (id) {
  el[id] = document.getElementById(id);
});

function atualizarPainel() {
  var mesAtual = hojeISO().slice(0, 7);
  el.totalClientes.textContent = clientes.length;
  el.clientesAtivos.textContent = clientes.filter(function (c) {
    return c.status === "ativo";
  }).length;
  el.novosMes.textContent = clientes.filter(function (c) {
    return String(c.dataCadastro || "").slice(0, 7) === mesAtual;
  }).length;
}

function clientesFiltrados() {
  var termo = semAcento(el.busca.value.trim());
  var tipo = el.filtroTipo.value;
  var status = el.filtroStatus.value;

  return clientes
    .filter(function (c) {
      if (tipo && c.tipo !== tipo) {
        return false;
      }
      if (status && c.status !== status) {
        return false;
      }
      if (!termo) {
        return true;
      }
      var texto = semAcento(c.nome + " " + c.telefone + " " + c.cidade);
      return texto.indexOf(termo) !== -1;
    })
    .sort(function (a, b) {
      return semAcento(a.nome).localeCompare(semAcento(b.nome));
    });
}

function renderizar() {
  atualizarPainel();

  var lista = clientesFiltrados();
  el.contador.textContent = "Mostrando " + lista.length + " de " + clientes.length + " clientes";
  el.mensagemVazia.hidden = lista.length !== 0;

  el.listaClientes.innerHTML = lista.map(function (c) {
    var seloStatus = c.status === "ativo"
      ? '<span class="selo selo-ativo">Ativo</span>'
      : '<span class="selo selo-inativo">Inativo</span>';
    var seloTipo = '<span class="selo selo-tipo">' + (c.tipo === "empresa" ? "Empresa" : "Pessoa") + "</span>";
    var botaoStatus = c.status === "ativo" ? "Marcar inativo" : "Marcar ativo";

    var html = '<article class="cliente' + (c.status === "inativo" ? " inativo" : "") + '">';
    html += "<h3>" + escaparHtml(c.nome) + " " + seloStatus + " " + seloTipo + "</h3>";
    html += "<p>📱 " + escaparHtml(c.telefone) + "</p>";
    if (c.email) {
      html += "<p>✉️ " + escaparHtml(c.email) + "</p>";
    }
    if (c.cidade) {
      html += "<p>📍 " + escaparHtml(c.cidade) + "</p>";
    }
    html += "<p>Cadastrado em " + formatarData(c.dataCadastro) + "</p>";
    if (c.observacoes) {
      html += "<p>📝 " + escaparHtml(c.observacoes) + "</p>";
    }
    html += '<div class="acoes-cliente">';
    html += '<button type="button" class="botao-pequeno" data-acao="editar" data-id="' + c.id + '">✏️ Editar</button>';
    html += '<button type="button" class="botao-pequeno" data-acao="opcoes" data-id="' + c.id + '">⋯ Mais opções</button>';
    html += "</div>";
    html += '<div class="mais-opcoes" id="opcoes-' + c.id + '">';
    html += '<button type="button" class="botao-pequeno" data-acao="status" data-id="' + c.id + '">' + botaoStatus + "</button>";
    html += '<button type="button" class="botao-pequeno botao-excluir" data-acao="excluir" data-id="' + c.id + '">🗑️ Excluir</button>';
    html += "</div>";
    html += "</article>";
    return html;
  }).join("");
}

function abrirFormulario() {
  el.blocoFormulario.hidden = false;
  el.blocoFormulario.scrollIntoView({ behavior: "smooth", block: "start" });
  el.nome.focus();
}

function fecharFormulario() {
  el.blocoFormulario.hidden = true;
  el.formCliente.reset();
  idEditando = null;
  el.tituloFormulario.textContent = "Novo cliente";
  el.btnSalvar.textContent = "Salvar cliente";
}

function proximoId() {
  return clientes.reduce(function (maior, c) {
    return Math.max(maior, c.id || 0);
  }, 0) + 1;
}

el.btnAbrirCadastro.addEventListener("click", function () {
  fecharFormulario();
  abrirFormulario();
});

el.btnCancelar.addEventListener("click", fecharFormulario);

el.formCliente.addEventListener("submit", function (evento) {
  evento.preventDefault();

  var dados = {
    nome: el.nome.value.trim(),
    telefone: el.telefone.value.trim(),
    email: el.email.value.trim(),
    cidade: el.cidade.value.trim(),
    tipo: el.tipo.value,
    observacoes: el.observacoes.value.trim()
  };

  if (!dados.nome || !dados.telefone) {
    alert("Preencha pelo menos o nome e o telefone do cliente.");
    return;
  }

  if (idEditando !== null) {
    clientes = clientes.map(function (c) {
      if (c.id === idEditando) {
        return Object.assign({}, c, dados);
      }
      return c;
    });
  } else {
    clientes.push(Object.assign({
      id: proximoId(),
      status: "ativo",
      dataCadastro: hojeISO()
    }, dados));
  }

  salvar();
  fecharFormulario();
  renderizar();
});

el.listaClientes.addEventListener("click", function (evento) {
  var botao = evento.target.closest("button[data-acao]");
  if (!botao) {
    return;
  }

  var id = Number(botao.getAttribute("data-id"));
  var acao = botao.getAttribute("data-acao");
  var cliente = clientes.find(function (c) { return c.id === id; });
  if (!cliente) {
    return;
  }

  if (acao === "opcoes") {
    document.getElementById("opcoes-" + id).classList.toggle("aberto");
  } else if (acao === "editar") {
    idEditando = id;
    el.nome.value = cliente.nome;
    el.telefone.value = cliente.telefone;
    el.email.value = cliente.email || "";
    el.cidade.value = cliente.cidade || "";
    el.tipo.value = cliente.tipo;
    el.observacoes.value = cliente.observacoes || "";
    el.tituloFormulario.textContent = "Editar cliente";
    el.btnSalvar.textContent = "Salvar alterações";
    abrirFormulario();
  } else if (acao === "status") {
    cliente.status = cliente.status === "ativo" ? "inativo" : "ativo";
    salvar();
    renderizar();
  } else if (acao === "excluir") {
    if (confirm('Excluir o cliente "' + cliente.nome + '"? Essa ação não pode ser desfeita.')) {
      clientes = clientes.filter(function (c) { return c.id !== id; });
      if (idEditando === id) {
        fecharFormulario();
      }
      salvar();
      renderizar();
    }
  }
});

["input", "change"].forEach(function (nomeEvento) {
  el.busca.addEventListener(nomeEvento, renderizar);
  el.filtroTipo.addEventListener(nomeEvento, renderizar);
  el.filtroStatus.addEventListener(nomeEvento, renderizar);
});

function campoCsv(valor) {
  return '"' + String(valor || "").replace(/"/g, '""') + '"';
}

el.btnExportar.addEventListener("click", function () {
  if (clientes.length === 0) {
    alert("Não há clientes para exportar.");
    return;
  }

  var linhas = ["Nome;Telefone;E-mail;Cidade/Bairro;Tipo;Status;Data de cadastro;Observações"];
  clientes
    .slice()
    .sort(function (a, b) { return semAcento(a.nome).localeCompare(semAcento(b.nome)); })
    .forEach(function (c) {
      linhas.push([
        campoCsv(c.nome),
        campoCsv(c.telefone),
        campoCsv(c.email),
        campoCsv(c.cidade),
        campoCsv(c.tipo === "empresa" ? "Empresa" : "Pessoa"),
        campoCsv(c.status === "ativo" ? "Ativo" : "Inativo"),
        campoCsv(formatarData(c.dataCadastro)),
        campoCsv(c.observacoes)
      ].join(";"));
    });

  var conteudo = "﻿" + linhas.join("\r\n");
  var blob = new Blob([conteudo], { type: "text/csv;charset=utf-8" });
  var link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "clientes-" + hojeISO() + ".csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
});

el.btnRestaurar.addEventListener("click", function () {
  if (confirm("Restaurar os dados de exemplo? Os clientes atuais serão substituídos.")) {
    clientes = dadosExemplo();
    fecharFormulario();
    salvar();
    renderizar();
  }
});

salvar();
renderizar();
