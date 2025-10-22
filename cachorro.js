class cachorro{

    constructor(nome, raca, idade){
        this.nome = nome;
        this.raca = raca;
        this.idade = idade;
    }

    latir(){
        return "Au Au!";
    }

    brincar(){
        return `${this.nome} está brincando!`;
    }
}
const cachorro1 = new cachorro("Rex", "Labrador", 3);
console.log(cachorro1.latir());
console.log(cachorro1.brincar());
const cachorro2 = new cachorro("Luna", "Poodle", 2);
console.log(cachorro2.latir());
console.log(cachorro2.brincar());
const cachorro3 = new cachorro("Max", "Bulldog", 4);
console.log(cachorro3.latir());
console.log(cachorro3.brincar());

