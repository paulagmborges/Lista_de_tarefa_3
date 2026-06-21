const musicas = [
    { titulo: "Faint", artista: "Link Park", duracao: 233 },
    { titulo: "Lithium", artista: "Nirvana", duracao: 200 },
    { titulo: "Chop Suey!", artista: "System of a Down", duracao: 203 }
]

for (const musica of musicas) {
    console.log(`Artista: ${musica.artista}, Título: ${musica.titulo}, Duração: ${musica.duracao} segundos`)
}

function calcularDuracaoTotal(musicas) {
    let total = 0

    for (const musica of musicas) {
        total = total + musica.duracao
    }

    console.log(`Total: ${total} segundos`)
}
calcularDuracaoTotal(musicas)
