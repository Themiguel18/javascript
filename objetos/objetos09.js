class Carros{
    constructor(marca, modelo){
        this.marca=marca
        this.modelo=modelo
        this.vel=0
        this.ligado=false
    }
    ligar(){
        this.ligado=true
    }
    desligar(){
        if(this.vel>0){
            console.log("O carro está em movimento!")
        }else{
            this.ligado=false
        }
    }
    acelerar() {
    if (this.ligado === false) {
        console.log("O carro está desligado!")
    } else {
        this.vel += 20
    }
}
    travar(){
        if(this.vel>=20){
            this.vel-=20
        }else{
            this.vel=0
        }
    }

}

const carro1=new Carros("Fiat", "Uno")
carro1.ligar()
carro1.acelerar()
carro1.acelerar()
carro1.acelerar()
console.log(carro1)