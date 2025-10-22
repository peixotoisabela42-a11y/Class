class carro {
    constructor(velocidade, modelo) {
        this.velocidade = velocidade;
        this.modelo = modelo;
    }
    acelerar(aceleracao) {
        this.velocidade += aceleracao;
    }
    frear(frenagem) {
        this.velocidade -= frenagem;
    }
    mostrarVelocidade() {
        return `A velocidade atual do ${this.modelo} é ${this.velocidade} km/h.`;
    }  
}

const meuCarro = new carro(0, "Fusca");
console.log(meuCarro.mostrarVelocidade());  
meuCarro.acelerar(50);
console.log(meuCarro.mostrarVelocidade()); 
meuCarro.frear(20);
console.log(meuCarro.mostrarVelocidade());  