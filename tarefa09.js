const contatos = [
    { nome: "Alice", telefone: "24-9568-7890", email: "alice@example.com" },
    { nome: "Lucas", telefone: "21-98765-4321", email: "lucas@example.com" },
    { nome: "Rodrigo", telefone: "21-9855-5555", email: "rodrigo@example.com" }
]

contatos.forEach((contato) => {
    console.log(`Nome: ${contato.nome}, Telefone: ${contato.telefone}, Email: ${contato.email}`)
})

const nomeBusca = "Alice"
let contatoEncontrado = false

for (const contato of contatos) {
    if (contato.nome === nomeBusca) {
        console.log(`Contato encontrado: Nome: ${contato.nome}, Telefone: ${contato.telefone}, Email: ${contato.email}`)
        contatoEncontrado = true
        break
    }
}

if (!contatoEncontrado) {
    console.log("Contato não encontrado.")
}