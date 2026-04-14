// Função que conta quantos números pares existem
function contarPares(vetor) {
  let contador = 0;

  // Percorremos o array
  for (let i = 0; i < vetor.length; i++) {
    // Verificamos se o número é par
    if (vetor[i] % 2 === 0) {
      contador++; // soma 1 ao contador
    }
  }

  // Retorna a quantidade de pares
  return contador;
}

// Teste
let valores = [2, 3, 4, 7, 10];
console.log("Quantidade de pares =", contarPares(valores));