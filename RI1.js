const personagem1 = {
    nome: "Steve Rogers",
    codinome: "Capitão América",
    armaPrincipal: "Escudo americano",
    armaSecundaria: "",
    velocidade: 85,
    forca: 75,
    resistencia: 80,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundária: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia
    }
}

const personagem2 = {
    nome: "Tony Stark",
    codinome: "Homem de Ferro",
    armaPrincipal: "Armadura de Ferro",
    armaSecundaria: "",
    velocidade: 90,
    forca: 70,
    resistencia: 85,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundária: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia
    }
}
const personagem3 = {
    nome: "Bruce Banner",
    codinome: "Hulk ",
    armaPrincipal: "",
    armaSecundaria: "",
    velocidade: 50,
    forca: 100,
    resistencia: 100,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundária: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia
    }
}

const personagem4 = {
    nome: "Peter Paker",
    codinome: "Homem Aranha",
    armaPrincipal: "Teia",
    armaSecundaria: "",
    velocidade: 90,
    forca: 70,
    resistencia: 60,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundária: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia
    }
}
const personagem5 = {
    nome: "Logan",
    codinome: "Wolverine",
    armaPrincipal: "Garras de Adamantium",
    armaSecundaria: "",
    velocidade: 85,
    forca: 80,
    resistencia: 98,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundária: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia
    }
}

const personagem6 = {
    nome: "T'Challa",
    codinome: "Pantera Negra",
    armaPrincipal: "Armadura",
    armaSecundaria: "Garras",
    velocidade: 80,
    forca: 70,
    resistencia: 90,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundária: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia
    }
}
const personagem7 = {
    nome: "Thor filho de Odin",
    codinome: "Thor",
    armaPrincipal: "Mjolnir",
    armaSecundaria: "",
    velocidade: 70,
    forca: 90,
    resistencia: 95,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundária: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia
    }
}

const personagem8 = {
    nome: "Thanos",
    codinome: "Thanos",
    armaPrincipal: "Manopla do infinito",
    armaSecundaria: "",
    velocidade: 70,
    forca: 100,
    resistencia: 90,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundária: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia
    }
}

const dados = [personagem1, personagem2, personagem3, personagem4, personagem5, personagem6, personagem7, personagem8]

let maiorForca
let maiorVelocidade
let maiorResistencia

for (let personagem of dados) {
    if (maiorForca == undefined) {
        maiorForca = personagem
    }
    else {
        if (maiorForca.forca < personagem.maiorForca) {
            maiorForca = personagem
        }
    }
    if (maiorVelocidade == undefined) {
        maiorVelocidade = personagem
    }
    else {
        if (maiorVelocidade.velocidade < personagem.velocidade) {
            maiorVelocidade = personagem
        }
    }
    if (maiorResistencia == undefined) {
        maiorResistencia = personagem
    }
    else {
        maiorResistencia.resistencia < personagem.resistencia
        maiorResistencia = personagem
    }
}


console.log('*****PERSONAGEM COM MAIOR VELOCIDADE:*****')
console.log(maiorForca.descricao())
console.log('----------------------------')

console.log('*****PERSONAGEM COM MAIOR VELOCIDADE:*****')
console.log(maiorVelocidade.descricao())
console.log('----------------------------')

console.log('*****PERSONAGEM COM MAIOR RESISTENCIA:*****')
console.log(maiorResistencia.descricao())
console.log('----------------------------')