class calcular{
    soma(a, b) {
        return a + b;
    }

    menos(a, b) {
        return a - b;
    }

    multiplicacao(a, b) {
        return a * b;
    }

    divisao(a, b) {
        if (b === 0) {
            throw new Error("No se puede dividir por cero");
        }
        return a / b;
    }

}

const calculadora = new calcular();
console.log("Soma: " + calculadora.soma(5, 3));  
console.log("menos: " + calculadora.menos(5, 3)); 
console.log("Multiplicação: " + calculadora.multiplicacao(5, 3));  
console.log("Divisão: " + calculadora.divisao(5, 1));  