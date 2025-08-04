//Pergunta ao usuário qual o dia da semana.
let diaDaSemana = prompt ("Estamos em qual dia da semana?");

//console.log para verificar a resposta enviada pelo usuário.
console.log ("Resposta do usuário: " , diaDaSemana);

//Converter-se-á a resposta para minúsculas para lidar com variações.
diaDaSemana = diaDaSemana.toLowerCase();

//Verifica-se se o dia é sábado, domingo ou variações.
if (diaDaSemana === "sábado" || diaDaSemana === "sabado" || diaDaSemana === "domingo") {
    alert ("Bom fim de semana!");
} else {alert ("Boa semana!");}