# 📚 Variáveis e Tipos Primitivos — Aula 06 (Módulo B)

**Curso:** JavaScript e ECMAScript para Iniciantes (Curso em Vídeo)  
**Professor:** Gustavo Guanabara  
**Foco da Aula:** Comentários no código, lógica de memória (analogia do estacionamento), delimitadores de texto (aspas e crase), regras de identificadores, execução direta no Node.js via VS Code, tipos primitivos, o valor `null` e o operador `typeof`.

---

## 1. Comentários no Código JavaScript

Comentários servem para documentar o código para você mesmo ou para outros programadores. Tudo o que estiver comentado é **ignorado pelo motor do JavaScript** na hora da execução.

* **Comentário de uma única linha (`//`):** Usado para anotações curtas ou para desativar temporariamente uma linha de código.
* **Comentário de múltiplas linhas (`/* ... */`):** Usado para blocos de texto maiores, cabeçalhos ou explicações detalhadas.

```javascript
// Este é um comentário de uma única linha

/*
   Este é um comentário de várias linhas.
   Tudo o que estiver entre barra-asterisco e asterisco-barra
   será completamente ignorado pelo JavaScript.
*/
```

*(Nota: Em arquivos HTML, dentro das tags `<style>` usa-se `/* ... */`, e fora delas na estrutura HTML usa-se `<!-- ... -->`.)*

---

## 2. Lógica de Organização de Variáveis na Memória (A Analogia do Estacionamento)

Para entender como o computador guarda informações, imagine a memória RAM como um **grande terreno de estacionamento**:

* **O Terreno:** É a memória do computador disponível para o seu programa.
* **As Vagas Demarcadas:** São os espaços reservados na memória onde guardamos dados. Cada vaga recebe um **nome** (o identificador da variável) para sabermos onde encontrar o que guardamos.
* **Os Veículos (Carros, Motos, Caminhões):** São os **dados** (valores) que estacionamos dentro dessas vagas.
* **O Sinal de Recebe (`=`):** Em JavaScript, o símbolo `=` **não** significa "igual", mas sim **"recebe"**. Quando escrevemos `var vaga1 = 'carro'`, estamos dizendo que a vaga chamada `vaga1` recebe o dado `'carro'`.
* **Substituição e Limpeza (`null`):** Se tirarmos um carro da vaga e colocarmos uma moto no lugar, o valor antigo é substituído. Se quisermos indicar intencionalmente que a vaga está demarcada, mas **vazia** (sem nenhum veículo estacionado no momento), atribuímos o valor **`null`**.

```javascript
let vagaA1 = 'Carro Azul'; // A vaga recebe 'Carro Azul'
vagaA1 = 'Moto Vermelha';  // O carro sai e a vaga recebe 'Moto Vermelha'
vagaA1 = null;             // A vaga continua existindo, mas agora está vazia (nula)
```

---

## 3. Delimitadores de Texto (`String`): Aspas Simples, Duplas e Crase

Em JavaScript, textos (*Strings*) podem ser delimitados de três formas diferentes:

| Delimitador | Exemplo | Quando Usar / Característica |
| :--- | :--- | :--- |
| **Aspas Simples (`'...'`)** | `'JavaScript'` | Muito comum no dia a dia; ideal quando o texto interno contém aspas duplas (`'Ele disse "Oi"'`). |
| **Aspas Duplas (`"..."`)** | `"Curso em Vídeo"` | Funciona exatamente igual às aspas simples; útil quando o texto interno tem apóstrofo (`"It's me"`). |
| **Crase (`` `...` ``)** | `` `Olá, ${nome}!` `` | Chamada de **Template String** (recurso moderno do ES6). Permite interpolar variáveis diretamente dentro do texto usando `${variavel}` e quebrar linhas facilmente. |

```javascript
let curso = 'JavaScript';
let canal = "Curso em Vídeo";
let mensagem = `Estou estudando ${curso} no ${canal}!`; // Template String com crase
```

---

## 4. Regras de Formação de Identificadores (Nomes de Variáveis)

Ao dar nome a uma variável, função ou constante (os **identificadores**), o JavaScript exige que você siga regras rígidas — caso contrário, o código dará erro de sintaxe:

### ✅ O que PODE:
1. Podem começar com **letra** (`a-z`, `A-Z`), **cifrão (`$`)** ou **sublinhado / underline (`_`)**.
2. Após o primeiro caractere, podem conter **letras**, **números (`0-9`)**, **`$`** ou **`_`**.
3. É permitido usar **acentos e símbolos** (ex.: `média`, `salário`), embora no mercado profissional prefira-se evitar acentos para manter compatibilidade internacional.

### ❌ O que NÃO PODE:
1. **Não podem começar com número** (ex.: `1nota` é inválido; `nota1` é válido).
2. **Não podem conter espaços em branco** (ex.: `nome completo` é inválido; use *camelCase* como `nomeCompleto` ou underline `nome_completo`).
3. **Não podem ser palavras reservadas** da própria linguagem (ex.: `var`, `let`, `function`, `alert`, `if`, `null`, `typeof`).

### 💡 Boas Práticas de Nomenclatura:
* **Case-Sensitive:** Maiúsculas e minúsculas fazem diferença (`idade` é diferente de `Idade` e de `IDADE`).
* **Nomes Significativos:** Evite letras soltas como `x`, `y`, `z`. Prefira nomes claros como `precoProduto`, `totalVendas`, `idadeUsuario`.
* **Padrão camelCase:** A primeira palavra começa com minúscula e as palavras seguintes começam com maiúscula (ex.: `dataDeNascimento`).

---

## 5. Usando o Node.js Diretamente pelo VS Code

Não precisamos criar um arquivo `.html` e abrir o navegador toda vez que quisermos testar lógica e variáveis. Podemos usar o **Node.js** direto no terminal do VS Code:

1. Abra o **VS Code** e abra o terminal integrado pressionando **`Ctrl + '`** (ou pelo menu *Terminal > Novo Terminal*).
2. Digite **`node`** e pressione **Enter** para entrar no modo interativo do Node (o prompt mudará para `>`).
3. Digite seus comandos JavaScript diretamente e pressione **Enter** para ver o resultado na hora:
   ```javascript
   > let n1 = 5
   > let n2 = 8.5
   > n1 + n2
   13.5
   > typeof n1
   'number'
   ```
4. **Para sair do modo interativo do Node:** Pressione **`Ctrl + C` duas vezes** ou digite **`.exit`** e dê Enter.

*(Também é possível criar um arquivo como `teste.js`, escrever o código nele e rodar no terminal com o comando `node teste.js`.)*

---

## 6. Tipos Primitivos e o Operador `typeof`

Embora o JavaScript seja uma linguagem de **tipagem dinâmica** (você não precisa avisar antes se a variável vai guardar número ou texto; ela se adapta ao valor recebido), internamente os dados possuem tipos bem definidos.

### Os Principais Tipos Primitivos do JavaScript:

1. **`number`:** Representa tanto números inteiros (`5`, `-12`, `1000`) quanto números reais/decimais (`3.14`, `8.5`). *(Inclui também valores especiais como `Infinity` e `NaN` — Not a Number).*
2. **`string`:** Cadeias de caracteres (textos, palavras, frases, números entre aspas como `'123'`).
3. **`boolean`:** Valores lógicos que só aceitam duas respostas: **`true`** (verdadeiro) ou **`false`** (falso).
4. **`undefined`:** Quando uma variável foi declarada (`let x;`), mas **ainda não recebeu nenhum valor**.
5. **`null`:** Representa a ausência intencional de valor (uma variável esvaziada de propósito).
6. **`object`:** Estruturas mais complexas como objetos literais (`{}`), vetores/arrays (`[]`) e, curiosamente, o próprio `null` por uma falha histórica da linguagem.
7. **`function`:** Funções também são tratadas como um tipo próprio no JavaScript.

### Descobrindo o Tipo com `typeof`

O operador **`typeof`** mostra qual é o tipo atual armazenado dentro de uma variável:

```javascript
let idade = 25;
let altura = 1.75;
let nome = "Guanabara";
let aprovado = true;
let semValor;
let vazio = null;

console.log(typeof idade);    // 'number'
console.log(typeof altura);   // 'number'
console.log(typeof nome);     // 'string'
console.log(typeof aprovado); // 'boolean'
console.log(typeof semValor); // 'undefined'
console.log(typeof vazio);    // 'object' (peculiaridade histórica do JS!)
```

> **📌 Curiosidade Clássica da Aula:** Por que `typeof null` retorna `'object'`?  
> Na primeira versão do JavaScript em 1995, a forma como os valores eram representados em bits na memória fazia com que `null` fosse identificado com a mesma etiqueta de `object`. Esse comportamento foi mantido até hoje para não quebrar sites antigos da internet.