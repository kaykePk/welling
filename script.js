
async function carregarNotebooks(perfilSelecionado = "todos") {
  const resposta = await fetch("notebooks.json");
  const notebooks = await resposta.json();

  const filtrados = perfilSelecionado === "todos"
    ? notebooks
    : notebooks.filter(nb => nb.perfil.includes(perfilSelecionado));

  const tabelaHTML = gerarTabela(filtrados);
  document.getElementById("tabela-container").innerHTML = tabelaHTML;
}

function gerarTabela(lista) {
  if (lista.length === 0) {
    return "<p>Nenhum notebook encontrado para esse perfil.</p>";
  }

  const headers = ["Nome", "Processador", "RAM", "SSD", "Tela", "GPU", "Sistema"];
  let html = "<table><tr>";

  headers.forEach(header => html += `<th>${header}</th>`);
  html += "</tr>";

  lista.forEach(nb => {
    html += "<tr>";
    html += `<td>${nb.nome}</td>`;
    html += `<td>${nb.processador}</td>`;
    html += `<td>${nb.ram}</td>`;
    html += `<td>${nb.ssd}</td>`;
    html += `<td>${nb.tela}</td>`;
    html += `<td>${nb.gpu}</td>`;
    html += `<td>${nb.sistema}</td>`;
    html += "</tr>";
  });

  html += "</table>";
  return html;
}


document.getElementById("perfil").addEventListener("change", function() {
  carregarNotebooks(this.value);
});


carregarNotebooks();
