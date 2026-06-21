const personagem1 ={
    nome: "Templário",
    vida: 100,
    ataque: 30,
    defesa: 70
}

const personagem2 ={
    nome: "Bruxa",
    vida: 80,
    ataque: 60,
    defesa: 40
}

for (let propriedade in personagem1) {
    console.log(
        propriedade + ":",
        personagem1[propriedade],
        "|",
        personagem2[propriedade]
    )
}

const poderTotal1 = personagem1.vida + personagem1.ataque + personagem1.defesa
const poderTotal2 = personagem2.vida + personagem2.ataque + personagem2.defesa

if (poderTotal1 > poderTotal2) {
    console.log("Personagem 1 tem o maior poder total.")
} else if (poderTotal2 > poderTotal1) {
    console.log("Personagem 2 tem o maior poder total.")
} else {
    console.log("Os personagens têm o mesmo poder total.")
}