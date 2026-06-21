const prompt = require("prompt-sync")()
const inventario = {
    espada: 1,
    pocao: 5,
    escudo: 2
}

for (let item in inventario) {
    console.log(item + ": " + inventario[item])
}

const itemUsado = prompt("Digite o nome do item que deseja usar:")

if (itemUsado in inventario) {

    if (inventario[itemUsado] > 0) {
        inventario[itemUsado] -= 1

        console.log(
            "Você usou um(a) " +
            itemUsado +
            ". Quantidade restante: " +
            inventario[itemUsado]
        )

    } else {
        console.log("Item esgotado.")
    }

} else {
    console.log("Item não encontrado no inventário.")
}