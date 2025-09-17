# 📚 Gerenciador de Estudantes

Este é um **mini projeto em Node.js** que implementa um sistema de gerenciamento de estudantes no terminal.  
Ele permite cadastrar, listar, buscar, calcular estatísticas e gerar relatórios sobre os estudantes.

---

## 🚀 Funcionalidades

- **Cadastro de estudantes** (nome, idade, notas)  
- **Listagem de todos os estudantes**  
- **Busca por nome**  
  - Busca exata (usando `find`)  
  - Busca parcial (usando `filter`)  
- **Cálculos estatísticos**
  - Média individual de cada estudante
  - Média geral da turma
  - Estudante com maior média
- **Relatórios**
  - Estudantes aprovados (média >= 7.0)
  - Estudantes em recuperação (5.0 ≤ média ≤ 6.9)
  - Estudantes reprovados (média < 5.0)

---

## 🛠️ Requisitos técnicos

- Node.js instalado (v14+ recomendado)  
- JavaScript puro (sem bibliotecas externas)  
- Estrutura baseada em **arrays e objetos**  
- Uso obrigatório dos métodos de array: `map`, `filter`, `find`, `reduce`  
- Validação de dados (nome, idade e notas)  
- Menu interativo no terminal  

---

## 📦 Como rodar

1. Clone este repositório ou copie o código para um arquivo chamado `gerenciador.js`.  

2. Abra o terminal na pasta do arquivo e execute:  
   ```bash
   node gerenciador.js
