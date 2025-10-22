class produto {
    constructor(id, nome, preco, estoque) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
    }

    atualizarEstoque(quantidade) {
        this.estoque += quantidade;
    }

    aplicarDesconto(percentual) {
        this.preco -= this.preco * (percentual / 100);
    }
}

const produto1 = new produto(1, "Notebook", 3000, 50);
console.log(`Produto: ${produto1.nome}, Preço: R$${produto1.preco}, Estoque: ${produto1.estoque}`);
produto1.atualizarEstoque(-5);
console.log(`Estoque após venda: ${produto1.estoque}`);
produto1.aplicarDesconto(10);
console.log(`Preço após desconto: R$${produto1.preco}`);
