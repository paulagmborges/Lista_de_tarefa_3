const produtos = [
    { nome: "Camiseta", preco: 50, quantidade: 20 },
    { nome: "Calça", preco: 100, quantidade: 15 },
    { nome: "Tênis", preco: 200, quantidade: 10 }
]

let valorTotalEstoque = 0

produtos.forEach((produto) => {
    const valorItem = produto.preco * produto.quantidade
    console.log(`${produto.nome}: R$ ${valorItem.toFixed(2)}`)
    valorTotalEstoque += valorItem
})

console.log(`Valor total do estoque: R$ ${valorTotalEstoque.toFixed(2)}`)