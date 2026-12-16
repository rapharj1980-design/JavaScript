# 📖 Dicionário Vivo de Comandos JavaScript (Cola de Estudo)

**Objetivo:** Este documento é um guia crescente e prático de todos os comandos, propriedades e funções em JavaScript que aprendemos ao longo do curso. Sempre que você aprender um comando novo nas próximas aulas, adicione-o aqui!

> **⚠️ Regra de Ouro do JavaScript (*Case-Sensitive*):**  
> O JavaScript diferencia letras **maiúsculas de minúsculas**. Um único caractere trocado (como `textcontent` em vez de `textContent`, ou `Alert` em vez de `alert`) faz o código dar erro (`TypeError` ou `ReferenceError`).

---

## 🧩 1. Manipulação do DOM e Estilos (Console / DevTools)

Estes comandos permitem alterar o conteúdo e a aparência de qualquer página web em tempo real pelo navegador. *(Lembre-se: `$0` é o atalho do Chrome DevTools para o elemento que você selecionou na aba **Elements**).*

### 1. Alterar o texto de um elemento
* **Como você anotou:** `$0.textcontent = "texto";`
* **Sintaxe correta:**
  ```javascript
  $0.textContent = "Novo texto";
  ```
* **O que faz:** Substitui todo o conteúdo de texto dentro do elemento selecionado (`$0`) pelo novo texto informado. *(Atenção ao **`C`** maiúsculo em `textContent`)*.

---

### 2. Mudar a cor de fundo de um elemento (ou da página)
* **Como você anotou:** `$style.backgorund = "cor";`
* **Sintaxe correta:**
  ```javascript
  // Para o elemento selecionado no inspetor ($0):
  $0.style.background = "black";

  // Ou para o fundo da página inteira (body):
  document.body.style.background = "black";
  ```
* **O que faz:** Acessa a propriedade de estilo CSS (`style`) e altera a cor ou plano de fundo (`background`) do elemento. *(Atenção ao `$0.` antes de `style` e à grafia correta de `background`)*.

---

### 3. Mudar a cor do texto (fonte) de um elemento
* **Como você anotou:** `$0.stylecolor = "cor";`
* **Sintaxe correta:**
  ```javascript
  $0.style.color = "red";
  ```
* **O que faz:** Altera a cor da letra do texto dentro do elemento selecionado (`$0`). *(Atenção ao **ponto `.`** separando `style` e `color`)*.

---

### 4. Aplicar filtros visuais (ex.: Preto e Branco)
* **Como você anotou:** `document.body.style.filter= "grayscale(100%)";`
* **Sintaxe correta:**
  ```javascript
  // Na página inteira:
  document.body.style.filter = "grayscale(100%)";

  // Ou apenas em uma imagem/elemento selecionado:
  $0.style.filter = "grayscale(100%)";
  ```
* **O que faz:** Aplica um filtro gráfico CSS no elemento. O `grayscale(100%)` remove todas as cores, deixando tudo em escala de cinza (preto e branco). Para remover o filtro, basta usar `""`.

---

## 🔔 2. Caixas de Diálogo e Interação

### 5. Exibir um aviso na tela (Alerta)
* **Como você anotou:** `alert("text")`
* **Sintaxe correta:**
  ```javascript
  alert("Olá, Mundo!");
  ```
* **O que faz:** Abre uma janela de diálogo (pop-up) nativa do navegador com uma mensagem e um botão "OK", pausando a interação com a página até o usuário fechar o aviso.

---

## ⏱️ 3. Temporizadores e Controle de Tempo

Comandos usados para agendar ações repetitivas e interrompê-las quando necessário.

### 6. Executar uma ação repetidamente em intervalos de tempo
* **Como você anotou:** `let id = setInterval(() => Alert(''texto"),tempo);`
* **Sintaxe correta:**
  ```javascript
  let id = setInterval(() => alert("Texto repetido!"), 3000);
  ```
* **O que faz:** Cria um temporizador que executa uma função repetidamente a cada intervalo de tempo definido em **milissegundos** (`1000` = 1 segundo; `3000` = 3 segundos).
  * **`let id = ...`:** Guarda o número identificador único desse temporizador em uma variável, para que possamos desligá-lo depois.
  * **`() => ...`:** É uma *Arrow Function* (função anônima curta) que diz ao `setInterval` o que ele deve fazer a cada ciclo.
  * *(Atenção ao **`a`** minúsculo em `alert` e às aspas simples `'...'` ou duplas `"..."` balanceadas)*.

---

### 7. Parar / Cancelar um temporizador ativo
* **Como você anotou:** `clearinterval(id);`
* **Sintaxe correta:**
  ```javascript
  clearInterval(id);
  ```
* **O que faz:** Interrompe imediatamente a repetição criada pelo `setInterval`, usando a variável `id` onde o identificador do temporizador foi salvo. *(Atenção ao **`I`** maiúsculo em `clearInterval`)*.

---

## 📋 Tabela Resumo (Consulta Rápida)

| Comando | Categoria | O que faz |
| :--- | :--- | :--- |
| `$0.textContent = "..."` | DOM / Texto | Muda o texto do elemento selecionado |
| `$0.style.background = "..."` | DOM / Estilo | Muda a cor de fundo do elemento |
| `$0.style.color = "..."` | DOM / Estilo | Muda a cor da letra do elemento |
| `document.body.style.filter = "grayscale(100%)"` | DOM / Filtro | Deixa a página inteira em preto e branco |
| `alert("...")` | Interação | Exibe uma janela de alerta na tela |
| `let id = setInterval(() => ..., tempo)` | Tempo | Repete uma ação a cada *X* milissegundos |
| `clearInterval(id)` | Tempo | Para a repetição iniciada pelo `setInterval` |