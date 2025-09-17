console.log("Iniciando o Gerenciador de Estudantes...");
// ===============================
// Gerenciador de Estudantes
// ===============================
// Requisitos do projeto:
// - Cadastro de estudantes (nome, idade, notas)
// - Listagem
// - Busca por nome (parcial, case-insensitive, find incluído)
// - Cálculos (médias, maior média)
// - Relatórios (aprovados, recuperação, reprovados)
// - Uso de map, filter, find, reduce
// - Menu via terminal
// ===============================

const readline = require("readline");

// Estrutura de dados (array de objetos)
let estudantes = [
  { nome: "Ana", idade: 20, notas: [8, 7.5, 9] },
  { nome: "Bruno", idade: 22, notas: [6, 5.5, 7] },
  { nome: "Carla", idade: 19, notas: [9, 8.5, 10] },
];

// ===============================
// Funções utilitárias
// ===============================

// Validar dados do estudante
function validarEstudante(nome, idade, notas) {
  if (!nome || nome.trim() === "") return "Nome inválido.";
  if (!Number.isInteger(idade) || idade <= 0) return "Idade deve ser um número inteiro positivo.";
  if (!Array.isArray(notas) || notas.length === 0) return "Notas inválidas.";
  if (notas.some((n) => isNaN(n) || n < 0 || n > 10)) return "Notas devem ser entre 0 e 10.";
  return null;
}

// Calcular média individual
function calcularMedia(notas) {
  return notas.reduce((soma, n) => soma + n, 0) / notas.length;
}

// ===============================
// Funcionalidades principais
// ===============================

// 1. Cadastro
function cadastrarEstudante(nome, idade, notas) {
  const erro = validarEstudante(nome, idade, notas);
  if (erro) {
    console.log("❌ Erro:", erro);
    return;
  }
  estudantes.push({ nome, idade, notas });
  console.log("✅ Estudante cadastrado com sucesso!");
}

// 2. Listagem
function listarEstudantes() {
  if (estudantes.length === 0) {
    console.log("Nenhum estudante cadastrado.");
    return;
  }
  estudantes.forEach((est, i) => {
    console.log(
      `${i + 1}. ${est.nome} | Idade: ${est.idade} | Notas: ${est.notas.join(", ")} | Média: ${calcularMedia(est.notas).toFixed(2)}`
    );
  });
}

// 3. Busca (usa find e filter)
function buscarEstudante(nomeBusca) {
  // Busca exata (find)
  const resultadoExato = estudantes.find(
    (est) => est.nome.toLowerCase() === nomeBusca.toLowerCase()
  );

  if (resultadoExato) {
    console.log(`🔎 Encontrado (exato): ${resultadoExato.nome} (Média: ${calcularMedia(resultadoExato.notas).toFixed(2)})`);
    return;
  }

  // Busca parcial (filter)
  const resultadoParcial = estudantes.filter((est) =>
    est.nome.toLowerCase().includes(nomeBusca.toLowerCase())
  );

  if (resultadoParcial.length === 0) {
    console.log("Nenhum estudante encontrado.");
  } else {
    resultadoParcial.forEach((est) => {
      console.log(`🔎 Encontrado (parcial): ${est.nome} (Média: ${calcularMedia(est.notas).toFixed(2)})`);
    });
  }
}

// 4. Cálculos gerais
function calcularEstatisticas() {
  if (estudantes.length === 0) {
    console.log("Nenhum estudante para calcular.");
    return;
  }

  const medias = estudantes.map((est) => calcularMedia(est.notas));
  const mediaGeral = medias.reduce((s, m) => s + m, 0) / medias.length;
  const melhorEstudante = estudantes.reduce((melhor, atual) =>
    calcularMedia(atual.notas) > calcularMedia(melhor.notas) ? atual : melhor
  );

  console.log(`📊 Média geral da turma: ${mediaGeral.toFixed(2)}`);
  console.log(`🏆 Melhor estudante: ${melhorEstudante.nome} (Média: ${calcularMedia(melhorEstudante.notas).toFixed(2)})`);
}

// 5. Relatórios
function relatorios() {
  const aprovados = estudantes.filter((e) => calcularMedia(e.notas) >= 7);
  const recuperacao = estudantes.filter((e) => calcularMedia(e.notas) >= 5 && calcularMedia(e.notas) < 7);
  const reprovados = estudantes.filter((e) => calcularMedia(e.notas) < 5);

  console.log("\n--- Relatórios ---");
  console.log("✅ Aprovados:", aprovados.map((e) => e.nome).join(", ") || "Nenhum");
  console.log("⚠️ Recuperação:", recuperacao.map((e) => e.nome).join(", ") || "Nenhum");
  console.log("❌ Reprovados:", reprovados.map((e) => e.nome).join(", ") || "Nenhum");
}

// ===============================
// Menu interativo via terminal
// ===============================

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function menu() {
  console.log(`
===== MENU =====
1. Cadastrar estudante
2. Listar estudantes
3. Buscar estudante
4. Estatísticas
5. Relatórios
6. Sair
`);
  rl.question("Escolha uma opção: ", (opcao) => {
    switch (opcao) {
      case "1":
        rl.question("Nome: ", (nome) => {
          rl.question("Idade: ", (idade) => {
            rl.question("Notas (separadas por vírgula): ", (notasStr) => {
              if (!notasStr.trim()) {
                console.log("❌ Você deve informar pelo menos uma nota.");
                menu();
                return;
              }
              const notas = notasStr.split(",").map((n) => parseFloat(n.trim()));
              cadastrarEstudante(nome, parseInt(idade), notas);
              menu();
            });
          });
        });
        break;
      case "2":
        listarEstudantes();
        menu();
        break;
      case "3":
        rl.question("Digite o nome para buscar: ", (nomeBusca) => {
          buscarEstudante(nomeBusca);
          menu();
        });
        break;
      case "4":
        calcularEstatisticas();
        menu();
        break;
      case "5":
        relatorios();
        menu();
        break;
      case "6":
        console.log("👋 Saindo...");
        rl.close();
        break;
      default:
        console.log("❌ Opção inválida.");
        menu();
    }
  });
}

menu();
