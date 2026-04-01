const produto1 = "Fone United Beats"
const produto2 = "Perfume Midnight Memories"
const produto3 = "Mochila Directioner"
const produto4 = "Tênis NU World"
const produto5 = "Jaqueta Take Me Home"
const produto6 = "Garrafa Dance the World"
const produto8 = "Paleta NU Glow"
const produto9 = "Poster Wave Your Flag World Tour"
const produto10 = "Poster On The Road Again Tour"

const produtos = ["Fone United Beats", "Perfume Midnight Memories","Mochila Directioner", "Tênis NU World", "Jaqueta Take Me Home","Garrafa Dance the World","Paleta NU Glow","Poster Wave Your Flag World Tour","Poster On The Road Again Tour"]

const valores = [129.90, 200.00, 80.00, 100.00, 250.00, 50.00, 30.00, 20.00, 20.00]

function mostrarEstoque() {
  console.log("ESTOQUE ATUAL")
  for (let i = 0; i < produtos.i++) {
    console.log({i} - {produtos[i]} | R$ {valores[i].toFixed(2)}`)
  }
  console.log("")
}

function adicionarProduto(nome, valor) {
  produtos.push(nome)
  valores.push(valor)
  console.log(Produto "{nome}" adicionado com sucesso!`)
  mostrarEstoque()
}


function removerProduto(indice) {
  if (indice >= 0 indice < produtos) {
    const removido = produtos[indice]
    produtos.splice(indice, 1)
    valores.splice(indice, 1)
    console.log(Produto "{removido}" removido com sucesso!)
  } else {
    console.log("Índice inválido. Nenhum produto removido.")
  }
  mostrarEstoque()
}
