# 📚 Primeiros Passos e Configuração do Ambiente — Aula 03

**Curso:** JavaScript e ECMAScript para Iniciantes (Curso em Vídeo)  
**Professor:** Gustavo Guanabara  
**Foco da Aula:** Mentalidade de Aprendizado na Programação (Prática Ativa vs. Passividade) e Preparação do Ambiente de Desenvolvimento (Google Chrome, Visual Studio Code e Node.js).

---

## 1. Mentalidade Estratégica: Como Aprender Programação de Verdade

Antes de instalar qualquer ferramenta, a Aula 03 traz uma reflexão essencial sobre as maiores armadilhas que fazem iniciantes desistirem de programar:

### ⚠️ Os Desafios e Frustrações Comuns
* **A Ilusão da Passividade:** Assistir a aulas em sequência como se fossem uma série de TV ("maratonar" vídeos) dá a falsa sensação de aprendizado. Na hora de escrever código do zero, a tela em branco trava o iniciante.
* **O Medo de Errar:** Mensagens de erro em vermelho no console ou no terminal não são sinais de fracasso — são **pistas diagnósticas** que o computador dá para ajudar você a corrigir a lógica.
* **Comparação Prematura:** Tentar comparar os primeiros scripts simples com sistemas complexos gera ansiedade desnecessária. Todo sistema grande é formado por pequenos blocos básicos.

### ✅ A Estratégia de Estudo Recomendada
1. **Prática Ativa (Mão na Massa):** Pause o vídeo, digite cada linha de código no seu próprio computador, teste variações e quebre o código de propósito para entender como ele reage.
2. **Anotações Próprias:** Documentar o que você aprendeu com suas próprias palavras (como estes arquivos `.md` no seu repositório Git) fixa o conhecimento muito mais do que apenas ler resumos prontos.
3. **Constância:** Estudar um pouco todos os dias é muito mais eficiente do que estudar 6 horas seguidas apenas uma vez na semana.

---

## 2. Preparação do Ambiente de Desenvolvimento

Para escrever, testar e executar códigos JavaScript tanto no navegador quanto no computador, preparamos o trio de ferramentas fundamentais:

### 🌐 1. Google Chrome (Navegador e DevTools)
* **Para que serve:** Será o nosso ambiente de execução **Lado Cliente (*Front-end*)**, além de fornecer o **Chrome DevTools** (`F12` / `Ctrl + Shift + I`) para inspecionar elementos e testar comandos no Console.
* **Site oficial:** [google.com/chrome](https://www.google.com/chrome/)
* **Dica:** Mantenha-o atualizado para garantir suporte aos recursos mais recentes do ECMAScript.

---

### 💻 2. Visual Studio Code — VS Code (Editor de Código)
* **Para que serve:** É o editor de código-fonte gratuito da Microsoft onde escreveremos nossos arquivos `.html`, `.css` e `.js` com destaque de sintaxe, autocompletar (*IntelliSense*) e terminal integrado.
* **Site oficial:** [code.visualstudio.com](https://code.visualstudio.com/)
* **Configurações e Extensões Recomendadas na Aula:**
  * **Pacote de Idioma (Opcional):** *Portuguese (Brazil) Language Pack* para deixar os menus em português.
  * **Live Server:** Cria um servidor local rápido que recarrega a página automaticamente no navegador sempre que você salva (`Ctrl + S`) um arquivo.
  * **Node.js Exec (ou uso direto do Terminal Integrado `Ctrl + '`):** Permite rodar arquivos `.js` diretamente dentro do VS Code.
  * **Auto Save (*Salvamento Automático*):** Ativar em *Arquivo > Salvamento Automático* evita esquecer de salvar antes de testar o código.

---

### 🟢 3. Node.js (Motor V8 fora do Navegador)
* **Para que serve:** Permite executar JavaScript diretamente no sistema operacional (**Lado Servidor / Terminal**), sem precisar abrir um navegador ou criar uma página HTML para cada exercício de lógica.
* **Site oficial:** [nodejs.org](https://nodejs.org/)
* **Qual versão escolher?** Instale sempre a versão **LTS (*Long Term Support*)**, que é a mais estável e recomendada para estudos e produção.

---

## 3. Checklist de Verificação no Terminal

Após instalar todas as ferramentas, abra o terminal integrado do VS Code (**`Ctrl + '`** ou menu *Terminal > Novo Terminal*) e execute os comandos abaixo para confirmar que tudo está funcionando corretamente:

```powershell
# Verifica se o Node.js foi instalado e mostra a versão:
node -v

# Verifica se o gerenciador de pacotes do Node (NPM) está ativo:
npm -v
```

* **Resultado esperado:** O terminal deve exibir os números das versões instaladas (por exemplo, `v22.x.x` e `10.x.x`) sem mensagens de erro.

---

## 🚀 Resumo da Aula 03

| Pilar da Aula | Objetivo Prático |
| :--- | :--- |
| **Postura Ativa** | Sair do modo "espectador" e digitar, testar e errar na prática. |
| **Google Chrome** | Rodar aplicações web e usar o Console/DevTools no lado cliente. |
| **VS Code** | Escrever código organizado, versionar com Git e usar o terminal integrado. |
| **Node.js (LTS)** | Executar scripts JavaScript diretamente no computador via motor V8. |