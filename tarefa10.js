const historico = []

function visitar(pagina) {
    historico.push(pagina)

    console.log("Visitando:", pagina)
    paginaAtual()
}

function voltar() {
    historico.pop()

    console.log("Voltou uma página")
    paginaAtual()
}

function paginaAtual() {
    console.log("Página atual:", historico[historico.length - 1])
}

visitar("Google")
visitar("YouTube")
visitar("GitHub")
visitar("Wikipedia")
voltar()
voltar()