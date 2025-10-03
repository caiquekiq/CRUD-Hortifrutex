const tabela = document.getElementById("tabelaProdutos")
let produto = JSON.parse(localStorage.getItem("produto")) || []
let edicaoIndex = ""

function carregarProdutos() {
    tabela.innerHTML = ""

    produto.forEach((item, index) => {
        tabela.innerHTML += `
            <tr>
                <td>${index+1}</td>
                <td>${item.nome}</td>
                <td>${item.codigo}</td>
                <td>${item.quantidade}</td>
                <td>${item.preco}</td>
                <td>
                    <button id="botaoEditar" onclick="editarItem(${index})">Editar</button>
                    <button id="botaoExcluir" onclick="excluirItem(${index})">Excluir</button>
                </td>
            </tr>
        `
    })
}

carregarProdutos()

function abrirPopup() {
  document.getElementById("popup").style.display = "flex"
}

function fecharPopup() {
    document.getElementById("popup").style.display = "none"
}

function editarItem(index) {
    edicaoIndex = index
    abrirPopup()

    document.getElementById("nomeEditado").value = produto[index].nome
    document.getElementById("codigoEditado").value = produto[index].codigo
    document.getElementById("quantidadeEditado").value = produto[index].quantidade
    document.getElementById("precoEditado").value = produto[index].preco
}

function salvarEdicao(index) {
    produto[edicaoIndex].nome = document.getElementById("nomeEditado").value
    produto[edicaoIndex].codigo = document.getElementById("codigoEditado").value
    produto[edicaoIndex].quantidade = document.getElementById("quantidadeEditado").value
    produto[edicaoIndex].preco = document.getElementById("precoEditado").value

    localStorage.setItem("produto", JSON.stringify(produto))
    carregarProdutos()
    fecharPopup()
}

function excluirItem(index) {
    produto.splice(index, 1)
    localStorage.setItem("produto", JSON.stringify(produto))
    carregarProdutos()
}