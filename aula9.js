const produtos = [
    "Fone United Beats",
    "Perfume Midnight Memories",
    "Mochila Directioner",
    "Tênis NU World",
    "Jaqueta Take Me Home",
    "Garrafa Dance the World",
    "Paleta NU Glow",
    "Poster Wave Your Flag World Tour",
    "Poster On The Road Again Tour"
  ]
  
  const valores = [129.90, 200.00, 80.00, 100.00, 250.00, 50.00, 30.00, 20.00, 20.00]
  
  function mostrarEstoque() {
    console.log("ESTOQUE:")
    for (let i = 0; i < produtos.length; i++) {
      console.log(i + " - " + produtos[i] + " | R$ " + valores[i])
    }
  }
  
  function adicionarProduto(nome, valor) {
    produtos.push(nome)
    valores.push(valor)
    console.log("Adicionei o produto " + nome)
    mostrarEstoque()
  }
  
  function removerProduto(indice) {
    if (indice < 0) {
      console.log("Índice errado, tenta de novo")
    } else if (indice >= produtos.length) {
      console.log("Índice errado, tenta de novo")
    } else {
      console.log("Removi o produto " + produtos[indice])
      produtos.splice(indice, 1)
      valores.splice(indice, 1)
    }
    mostrarEstoque()
  }