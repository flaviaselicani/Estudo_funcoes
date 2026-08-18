// function verificaIdade(idade){
//     if (idade >= 18){
//         console.log("Maior de idade");
//     }else {
//         console.log("Menor de idade");
//     }
// }console.log(verificaIdade("teste"));

// function soma(a,b){
//     return a+b;
// }console.log('A soma é: ' + soma(10,5));

function raizQuadrada(numero) {
    if (numero < 0) {
        return "Não existe raiz real para número negativo";
    }

    if (numero === 0) {
        return 0;
    }

    let estimativa = numero;

    for (let i = 0; i < 20; i++) {
        estimativa = (estimativa + numero / estimativa) / 2;
        console.log(estimativa);
    }

    return estimativa;
}

console.log(raizQuadrada(64));