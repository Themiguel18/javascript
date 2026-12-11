const pessoa=document.getElementById('pessoa')
class pessoas {
    constructor(nome, idade, altura) {
        this.nome=nome
        this.idade=idade
        this.altura=altura
    }
}

const p1=new pessoas('Luciano', 19, 1.77)
const p2=new pessoas('Miguel', 18, 1.77)
console.log(p1)
console.log(p2)