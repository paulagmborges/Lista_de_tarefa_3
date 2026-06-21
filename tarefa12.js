
let inicio = null

function adicionar(tarefa) {

    const novoNo = {
        valor: tarefa,
        proximo: null
    }

    if (inicio === null) {
        inicio = novoNo
    } else {

        let atual = inicio

        while (atual.proximo !== null) {
            atual = atual.proximo
        }
        atual.proximo = novoNo
    }
}

function remover(tarefa) {

    if (inicio === null) {
        return
    }

    if (inicio.valor === tarefa) {
        inicio = inicio.proximo
        return
    }

    let atual = inicio

    while (atual.proximo !== null) {

        if (atual.proximo.valor === tarefa) {
            atual.proximo = atual.proximo.proximo
            return
        }
        atual = atual.proximo
    }
}

function exibir() {

    let atual = inicio

    while (atual !== null) {
        console.log(atual.valor)
        atual = atual.proximo
    }

}

adicionar("Estudar JavaScript")
adicionar("Fazer exercícios")
adicionar("Assistir à aula")
adicionar("Revisar conteúdo")
console.log("Lista antes de remover:")
exibir()
remover("Assistir à aula")
console.log("Lista depois de remover:")
exibir()