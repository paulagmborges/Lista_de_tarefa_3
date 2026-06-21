const fila = []

function chegarPaciente(nome) {
    fila.push(nome)
    console.log(nome + " chegou à clínica.")
    exibirFila()
}

function chamarProximo() {
    const paciente = fila.shift()
    console.log("Próximo paciente: " + paciente)
    exibirFila()
}

function exibirFila() {
    console.log("Fila:", fila)
}

chegarPaciente("Paula")
chegarPaciente("danielle")
chegarPaciente("Maria")
chegarPaciente("Rodrigo")
chegarPaciente("Alice")
chamarProximo()
chamarProximo()
chamarProximo()