const produto ={
    nome: "Geladeira",
    preco: 2500,
    categoria: "Eletrodomésticos",
    quantidadeEmEstoque: 10
}

for (let propriedades in produto){

    console.log(produto[propriedades])
}

produto.desconto =0.1

const precoFinal = produto.preco - (produto.preco * produto.desconto)
 console.log( "Preco com desconto:" +precoFinal)
