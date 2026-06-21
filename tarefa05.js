
const orcamento = {
    alimentacao: { planejado: 800, gasto: 550 },
    transporte: { planejado: 300, gasto: 350 },
    lazer: { planejado: 200, gasto: 150 },
    saude: { planejado: 400, gasto: 450 }
}

for (let categoria in orcamento) {
    const planejado = orcamento[categoria].planejado
    const gasto = orcamento[categoria].gasto

    if (gasto <= planejado) {
        console.log(categoria + ": Dentro do orçamento")
    } else {
        console.log(categoria + ": Acima do orçamento")
    }
}

let saldoGeraldoMes = 0
for (let categoria in orcamento) {
    saldoGeraldoMes += orcamento[categoria].planejado - orcamento[categoria].gasto
}
console.log("Saldo geral do mês: R$" + saldoGeraldoMes.toFixed(2))