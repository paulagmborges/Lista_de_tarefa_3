const funcionario = {
    nome: "Paula Gomes",
    cargo: "Desenvolvedora de Software",
    salario: 5000,
    anosExperiencia: 7
}
for (let propriedade in funcionario) {
    console.log(propriedade + ":", funcionario[propriedade])
}
let bonus = 0
if (funcionario.anosExperiencia <= 2) {
    bonus = funcionario.salario * 0.05
} else if (funcionario.anosExperiencia <= 5) {
    bonus = funcionario.salario * 0.10
} else {
    bonus = funcionario.salario * 0.15
}
console.log("Bônus anual: R$" + bonus.toFixed(2))