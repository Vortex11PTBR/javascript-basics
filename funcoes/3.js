function incrementarJuros(valor, percentualJuros) {
    const valordeAcrescimo = (percentualJuros / 100) * valor;
    return valor + valordeAcrescimo;
}

console.log(incrementarJuros(100,10));
console.log(incrementarJuros(100,15));
console.log(incrementarJuros(100,20));


// Problema 1

function EscrevaMeuNome(nome) {
    console.log('Meu nome é ' + nome);
}

EscrevaMeuNome('João');
EscrevaMeuNome('Pedro');

// Problema 2

function MaiorDeIdade(idade) {
    if (idade >= 18) {
        console.log('Maior de Idade');
    } else {
        console.log('Menor de Idade');
    }
}

MaiorDeIdade(20);

// Problema 3

function aplicarDesconto (valor, desconto) {
    return (valor - (valor * (desconto / 100)));
}

function aplicarJuros(valor, juros) {
    return (valor + (valor * juros / 100));
}

const precoEtiqueta = 100;
const formaPagamento = 2;

if (formaPagamento === 1) {
    console.log(aplicarDesconto(precoEtiqueta, 10));
} else if (formaPagamento === 2) {
    console.log(aplicarDesconto(precoEtiqueta, 15));
} else if (formaPagamento === 3) {
    console.log(precoEtiqueta);
} else if (formaPagamento === 4) {
    console.log(aplicarJuros(precoEtiqueta, 10));
}