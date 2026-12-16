# 📚 Alfabetizando em JavaScript — Aula 01

**Professor:** Gustavo Guanabara (Curso em Vídeo)  
**Foco da Aula:** Arquitetura Cliente-Servidor, Tríade Web (HTML, CSS, JS) e Manipulação do DOM via DevTools.

---

## 1. Arquitetura Web: Cliente vs. Servidor

Antes de escrever código, a aula estabelece onde o JavaScript atua na web:

* **Lado Servidor (*Back-end*):** Onde ficam armazenados os bancos de dados, regras de negócio pesadas e os arquivos originais do site.
* **Lado Cliente (*Front-end*):** O navegador do usuário (Google Chrome, por exemplo). **É aqui que o nosso curso começa e onde o JavaScript trabalha** manipulando o que aparece na tela em tempo real.

---

## 2. A Metáfora do Jornal (HTML, CSS e JavaScript)

Para entender como as três tecnologias principais da web trabalham juntas sem se misturarem, usamos a analogia da produção de um jornal:

| Papel no Jornal | Tecnologia | Função no Site |
| :--- | :--- | :--- |
| **1. Jornalista** | **HTML** | Escreve as matérias, define os títulos, parágrafos e insere as fotografias. É o **conteúdo e a estrutura**. |
| **2. Designer** | **CSS** | Cuida da diagramação, das cores, das fontes e do alinhamento. É o **visual e a aparência**. |
| **3. Programador** | **JavaScript** | Faz as conexões, validações, interatividade e lógica. É o **cérebro e o comportamento**. |

---

## 3. Prática no Navegador: O Poder do JavaScript

Na parte prática da aula, testamos o impacto real do JavaScript nos sites que usamos diariamente (como Google, YouTube e G1) utilizando o **Chrome DevTools** (`F12` ou `Ctrl + Shift + I`).

### Passo A: Desabilitando e Reabilitando o JavaScript

Ao desligar o JavaScript no navegador, percebemos que sites modernos param de carregar vídeos, menus interativos e pesquisas dinâmicas.

1. Abra o **DevTools** (`Ctrl + Shift + I` ou clique com o botão direito na página > **Inspecionar**).
2. Com o painel do DevTools em foco, pressione **`Ctrl + Shift + P`** para abrir o menu de comandos (*Run command*).
3. Digite **`javascript`** e selecione **Disable JavaScript** (pressione **Enter**).
4. Recarregue a página (**`F5`**) para ver o site "quebrar" ou pedir a ativação do JS (um ícone amarelo de alerta aparecerá na aba *Sources*).
5. **Para reativar:** Pressione **`Ctrl + Shift + P`** novamente, digite **`javascript`**, selecione **Enable JavaScript** e recarregue a página (`F5`) ou volte à URL raiz do site (`google.com`).

---

### Passo B: Manipulando Sites ao Vivo pelo Console (Atualizado)

Nos exemplos clássicos da aula, selecionávamos elementos usando seletores fixos como `document.querySelector('div#logo')`. Como os sites modernos mudam constantemente os nomes de suas classes, IDs e utilizam *iframes* ou *Shadow DOM*, a forma mais segura e atual de praticar no Console é usando o **Inspetor + atalho `$0`**.

> **⚠️ Atenção à sintaxe do JavaScript (*Case-Sensitive*):**
> * Escreva sempre **`document`** com **`d` minúsculo** (`Document` com `D` maiúsculo gera erro `Cannot read properties of undefined`).
> * O filtro preto e branco em CSS escreve-se **`grayscale(100%)`**.

#### 1. Mudar a cor de fundo da página
Na aba **Console**, digite:
```javascript
document.body.style.background = 'black';
```

#### 2. Deixar uma imagem ou logótipo em preto e branco
1. Clique na seta de inspeção (`Ctrl + Shift + C`) no canto superior esquerdo do DevTools e clique sobre o logótipo (ex.: logo do Google).
2. Verifique na aba **Elements** se a linha exata da imagem ficou destacada em azul (isso define o atalho automático `$0`).
3. No **Console**, aplique o filtro:
```javascript
// Forma atualizada (usando o elemento selecionado no inspetor):
$0.style.filter = 'grayscale(100%)';

// Forma clássica (funciona apenas se o site tiver exatamente esse seletor):
// document.querySelector('img[alt="Google"]').style.filter = 'grayscale(100%)';
```

#### 3. Esconder e reexibir um elemento
Com o elemento selecionado (`$0`):
```javascript
// Esconde o elemento e remove o espaço que ele ocupava:
$0.style.display = 'none';

// Faz o elemento voltar ao normal:
$0.style.display = '';
```

#### 4. Alterar textos de manchetes ou links na tela
1. Use a seta de inspeção (`Ctrl + Shift + C`) e clique exatamente em cima do texto desejado (evite clicar fora para não selecionar o `<body>` inteiro).
2. Confirme no Console digitando `$0` e apertando **Enter** para ter certeza de que selecionou apenas a tag do texto (ex.: `<a>`, `<h1>`, `<span>`).
3. Altere o texto com `.textContent`:
```javascript
$0.textContent = 'Aprendendo JavaScript na prática!';
```

---

## 💡 Resumo de Comandos Rápidos (Cola de Estudo)

| Ação | Comando no Console |
| :--- | :--- |
| **Testar alerta na tela** | `alert('Olá, Mundo!')` |
| **Mudar cor de fundo** | `document.body.style.background = 'black'` |
| **Aplicar filtro cinza** | `$0.style.filter = 'grayscale(100%)'` |
| **Esconder elemento** | `$0.style.display = 'none'` |
| **Alterar texto** | `$0.textContent = 'Novo texto'` |

*(Nota: Todas essas alterações feitas via Console existem apenas na memória temporária do seu navegador; ao pressionar **`F5`**, o site volta ao estado original enviado pelo servidor).*