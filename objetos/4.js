

class Pessoa {
    
    nome;
    idade;

    constructor(nome, idade)  {
        this.nome = nome;
        this.idade = idade;
        this.anoNascimento  = 2026 - idade;
    }

    descrever() {
        console.log(`Meu nome é ${this.nome} e minha idade é ${this.idade}`);
    }
}

const vitor = new Pessoa('Vitor', 25);
const joao = new Pessoa('João', 22);

console.log(vitor);
console.log(joao);


// Problema 1

class Carro {

    marca;
    cor;
    gastoMedio;

    constructor(marca, cor, gastoMedio){
        this.marca = marca;
        this.cor = cor;
        this.gastoMedio = gastoMedio;
    }

    calcularGastoDePercurso(distancia, precoCombustivel) {
        return distancia * this.gastoMedio * precoCombustivel;
    }
    
}

const uno = new Carro('Fiat', 'vermelho', 1/12);
console.log(uno.calcularGastoDePercurso(70, 5));

// Problema 2

class pessoa {
    nome;
    peso;
    altura;

    constructor(nome, peso, altura){
        this.nome = nome;
        this.peso = peso;
        this.altura = altura;
    }

    calcularImc() {

        return this.peso / (Math.pow(this.altura, 2));
    }

    classificarImc() {
        const imc = this.calcularImc();
        if (imc < 18.5) {
            return ('Abaixo do peso'); 
        }
        else if (imc >=18.5 && imc < 25) {
            return ('Peso normal');
        }
        else if (imc >=25 && imc < 30) {
            return ('Acima do peso');
        }
        else if (imc >=30 && imc < 40) {
            return ('Obeso');
        }
        else {
            return ('Obesidade grave');
        }
    }
}

const jose = new pessoa('Jose', 70, 1.8);
console.log(jose.classificarImc());