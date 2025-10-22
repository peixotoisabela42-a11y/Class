class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
    apresentar() {
        return `Olá, meu nome é ${this.nome} e eu tenho ${this.idade} anos.`;


    }


}

const pessoa1 = new Pessoa("Isabela", 18);
console.log(pessoa1.apresentar()); 
