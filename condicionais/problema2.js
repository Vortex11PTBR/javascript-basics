// Problema 1

const precoEtanol = 4.52;
const precoGasolina = 6.57;
const distancia = 300;

tipoCombustivel = 'gasolina';

if (tipoCombustivel === 'etanol') {
    gastoMedio = 7;
    gastoTotal = (distancia / gastoMedio) * precoEtanol;
} else {
    gastoMedio = 12;
    gastoTotal = (distancia / gastoMedio) * precoGasolina;
}

console.log(gastoTotal.toFixed(2));




// Problema 2

const nota1 = 10;
const nota2 = 8;
const nota3 = 4;

const media = (nota1 + nota2 + nota3) / 3;

console.log('Média final =', media.toFixed(2) ,',logo:');

if(media >= 7) {
    console.log('Aprovado');
}
else if (media < 7 && media >= 5) {
    console.log('Recuperação');
}
else {
    console.log('Reprovado');
}

//  Problema 3

const peso = 70;
const altura = 1.70;

const IMC = peso / (altura * altura);

if (IMC > 40) {
    console.log('Obesidade Grave');
} else if (IMC < 40 && IMC >= 30){
    console.log('Obeso');
} else if (IMC < 30 && IMC >= 25){
    console.log('Acima do Peso');
} else if (IMC < 25 && IMC >= 18.5) {
    console.log('Peso Normal');
} else {
    console.log('Abaixo do peso');
}

// Problema 4

const valorProduto = 1000;
const opcaoPagamento = 4;
let valorTotal;

console.log('Opções Pagamento: ')
console.log('(1) - Débito ')
console.log('(2) - Dinheiro/Pix ')
console.log('(3) - 2 Parcelas ')
console.log('(4) - 3 ou + Parcelas ')


if(opcaoPagamento === 1) {
    valorTotal = (valorProduto * 0.9);
    console.log('O valor total no Débito será de ', valorTotal.toFixed(2), ' reais');
} else if(opcaoPagamento === 2){
    valorTotal = (valorProduto * 0.85);
    console.log('O valor total no Dinheiro/Pix será de ', valorTotal.toFixed(2), ' reais');
} else if(opcaoPagamento === 3){
    valorTotal = valorProduto;
    console.log('O valor total será de ', valorTotal, ' reais');
} else if(opcaoPagamento === 4){
    valorTotal = (valorProduto) + (valorProduto * 0.1);
    console.log('O valor total em 4 parcelas será de ', valorTotal, ' reais');
}