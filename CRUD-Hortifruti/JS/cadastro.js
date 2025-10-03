const form = document.getElementById("formularioEntrada")
let produto = JSON.parse(localStorage.getItem("produto")) || []

function abrirPopup() {
  document.getElementById("popup").style.display = "flex"
}

form.addEventListener("submit", (event) => {
  event.preventDefault()

  let nome = document.getElementById("nome").value
  let codigo = document.getElementById("codigo").value
  let quantidade = document.getElementById("quantidade").value
  let preco = document.getElementById("preco").value

  produto.push({nome, codigo, quantidade, preco})

  localStorage.setItem("produto", JSON.stringify(produto))

  form.reset()

  abrirPopup()
})

function fecharPopup() {
    document.getElementById("popup").style.display = "none"
}