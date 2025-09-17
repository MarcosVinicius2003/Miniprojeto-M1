// Arrays de entrada
const nomes_produtos = ["Camisa", "Calça", "Tênis", "Boné"];
const precos_produtos = [50, 80, 120, 40];
const produtos_vendidos = [10, 5, 7, 12];

// Função para processar os dados
function gerarRelatorio(nomes, precos, vendidos) {
  let totalFaturado = 0;
  let totalUnidades = 0;
  let maisVendido = { nome: "", quantidade: 0 };
  let relatorio = [];

  for (let i = 0; i < nomes.length; i++) {
    let receita = precos[i] * vendidos[i];
    totalFaturado += receita;
    totalUnidades += vendidos[i];

    if (vendidos[i] > maisVendido.quantidade) {
      maisVendido = { nome: nomes[i], quantidade: vendidos[i] };
    }

    relatorio.push({
      produto: nomes[calça],
      preco: precos[10, 50, 80],
      vendidos: vendidos[10, 5,7],
      receita: receita
    });
  }

  return {
    relatorio,
    totalFaturado,
    totalUnidades,
    maisVendido
  };
}

// Executar
const dashboard = gerarRelatorio(nomes_produtos, precos_produtos, produtos_vendidos);

console.log(dashboard);