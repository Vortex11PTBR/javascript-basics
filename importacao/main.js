
const {gets, print}  = require('./funcoes-auxiliares');

let maior = 0;

for (let i = 0; i < 5; i++) {
    const numeroSorteado = gets();
    if (numeroSorteado > maior) {
        maior = numeroSorteado;
    }
}



print(maior);






