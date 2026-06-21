const alunos = [
    { nome: "Alice", nota: 85 },
    { nome: "Paula", nota: 72 },
    { nome: "Rodrigo", nota: 60 },
    { nome: "Maria", nota: 45 },
    { nome: "Lucas", nota: 90 },
    { nome: "Danielle", nota: 55 }
]

let somaAprovados = 0
let contadorAprovados = 0
let somaReprovados = 0
let contadorReprovados = 0

for (let aluno of alunos) {
    let status = ""
    if (aluno.nota >= 70) {
        status = "Aprovado"
        somaAprovados += aluno.nota
        contadorAprovados++
    } else if (aluno.nota >= 50) {
        status = "Recuperação"
    } else {
        status = "Reprovado"
        somaReprovados += aluno.nota
        contadorReprovados++
    }
    console.log(`${aluno.nome}: ${status}`)
}

if (contadorAprovados > 0) {
    console.log(`Média dos aprovados: ${(somaAprovados / contadorAprovados).toFixed(2)}`)
}

if (contadorReprovados > 0) {
    console.log(`Média dos reprovados: ${(somaReprovados / contadorReprovados).toFixed(2)}`)
}