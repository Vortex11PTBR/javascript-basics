

const precoCombustivel = 5.79;
const kmPorLitros = 12;
const distanciaEmKm = 1580;

const litrosConsumidos = distanciaEmKm / kmPorLitros;
const valorgasto = litrosConsumidos * precoCombustivel;

console.log(valorgasto.toFixed(2));