const notas = [];

notas.push(8);
notas.push(7);
notas.push(3);
notas.push(2);
notas.push(1);
notas.push(10);

let soma = 0;

for (let i = 0; i < notas.length; i++ ) {
    const nota = notas[i];
    soma = soma + nota;

}

const media = soma / notas.length;
console.log(media);

//Problema 1

const numero = 9;

for (let i = 1; i <= 10; i++) {
    console.log(i * numero);
    
}


//Problema 2

const array = [15,23,12,6,8,14,9,0];

for (let i = 0; i < array.length; i++) {

    const number = array[i];
    
    if(number % 2 === 0){
        console.log(number);
    } 

}