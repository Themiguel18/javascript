class Telemovel{
    constructor(marca, modelo, bateria) {
        this.marca = marca;
        this.modelo = modelo;
        this.bateria = bateria;
    }
    ligado=function(){
        this.ligado=true
    }
    desligar=function(){
        this.ligado=false
    }
    usar=function(){
        if(this.bateria>0){
            this.bateria--
        }else if(this.bateria==0){
            console.log('Bateria descarregada')
        }

    }
}

const t1=new Telemovel('Samsung', 'A20', 100)
t1.usar()
console.log(`Marca: ${t1.marca}`)
console.log(`Modelo: ${t1.modelo}`)
console.log(`Bateria: ${t1.bateria}`)
console.log(`Ligado: ${(t1.ligado? "sim": 'nao')}`)



