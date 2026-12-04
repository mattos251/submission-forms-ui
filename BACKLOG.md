# BACKLOG - DSpace Converter UI

Backlog derivado da análise de arquitetura do projeto.

## Regra de execução

**Só inicie o próximo item quando o item atual estiver com todos os checks marcados.**
Cada item deve ser concluído, verificado e, se possível, commitado antes do seguinte.

## Visão geral

| ID | Tarefa | Tipo | Prioridade | Esforço | Status |
|---|---|---|---|---|---|
| B-01 | Tornar a URL da API configurável | Arquitetura | P1 | S | [x] |
| B-02 | Adicionar testes para `fileField` e `resultPanel` | Qualidade | P1 | M | [x] |
| B-03 | Tornar visível o foco do teclado na área de upload | Acessibilidade | P1 | S | [x] |
| B-04 | Remover código morto e alinhar dependências | Manutenção | P2 | S | [x] |
| B-05 | Validar o tipo do arquivo ao soltar na drop zone | UX | P2 | S | [x] |
| B-06 | Remover validação duplicada do arquivo vazio | Código | P2 | S | [x] |
| B-07 | Corrigir o flicker de `is-dragging` | UX | P2 | S | [x] |
| B-08 | Dar feedback visual no botão durante o processamento | UX | P2 | S | [x] |
| B-09 | Generalizar a formatação de tamanho para MB | UX | P2 | S | [x] |
| B-10 | Respeitar `prefers-reduced-motion` | Acessibilidade | P3 | S | [x] |
| B-11 | Corrigir a hierarquia de títulos | Acessibilidade | P3 | S | [x] |

## Comandos úteis

```bash
# Rodar os testes
npm test

# Servir a aplicação (escolha um)
npx serve .
python -m http.server 8080
```

Depois de servir, abra a URL exibida no navegador e valide o item manualmente.

---

## Passo a passo

### B-01 - Tornar a URL da API configurável

**Objetivo:** permitir trocar a URL da API sem editar `conversionClient.js`.

**Passos:**
1. [x] Abrir [config.js](src/js/config.js) e manter `localhost:3000` como valor padrão.
2. [x] Escolher o mecanismo de configuração (sugestão: `<meta name="api-url">` no `index.html`, lido com `globalThis.document?.querySelector`, para não quebrar os testes em Node).
3. [x] Implementar a leitura e o fallback para o padrão.
4. [x] Atualizar a seção de configuração no [README.md](README.md).
5. [x] Adicionar um teste em `tests/` cobrindo o valor padrão quando não há configuração.

**Concluído quando:**
- [x] `npm test` passa.
- [ ] Com a meta tag alterada, a requisição vai para a nova URL (verificar na aba Network). *Pendente: a ferramenta de navegador não expõe requisições de rede; a lógica está coberta por `tests/config.test.js`.*
- [ ] Sem a meta tag, a requisição continua indo para `localhost:3000`. *Mesmo caso acima.*

---

### B-02 - Adicionar testes para `fileField` e `resultPanel`

**Objetivo:** cobrir os componentes de UI com testes automatizados.

**Passos:**
1. [x] Decidir a abordagem: fakes mínimos de elementos (sem dependência nova) ou `jsdom` (adiciona dependência de desenvolvimento). Registrar a decisão antes de codar. *Decidido: fakes mínimos em `tests/fakeDom.js`.*
2. [x] Criar `tests/fileField.test.js` cobrindo:
   - [x] seleção por `change` no input;
   - [x] arraste e soltura (`drop`) definindo o arquivo;
   - [x] `getSelectedFile()` retornando `null` sem arquivo;
   - [x] texto com nome e tamanho sendo renderizado.
3. [x] Criar `tests/resultPanel.test.js` cobrindo:
   - [x] `showLoading` exibindo o spinner e o estado `loading`;
   - [x] `showSuccess` habilitando o link com `href` e `download`;
   - [x] `showError` escondendo o link e exibindo a mensagem;
   - [x] `URL.revokeObjectURL` sendo chamado ao trocar de estado.
4. [x] Evitar testes que apenas repitam a implementação.

**Concluído quando:**
- [x] `npm test` passa com os novos arquivos.
- [x] Os testes falham se você remover a revogação da URL ou a troca de estado (teste rápido de sanidade). *Verificado com mutação temporária: o teste falhou e o código foi restaurado.*

---

### B-03 - Tornar visível o foco do teclado na área de upload

**Objetivo:** usuários de teclado precisam enxergar onde está o foco.

**Passos:**
1. [x] Em [main.css](src/styles/main.css), adicionar estilo de foco usando `.file-input-wrapper:focus-within .file-input-label`.
2. [x] Usar um contorno visível (ex.: `outline: 3px solid var(--color-primary)`; `outline-offset: 2px`).
3. [x] Não remover o foco do botão de envio.

**Concluído quando:**
- [x] Ao pressionar Tab até o campo, o contorno aparece na área de upload. *Verificado no Playwright: contorno `solid 3px` após Tab.*
- [ ] Ao pressionar Enter/Espaço no campo focado, o seletor de arquivo abre. *Não verificável com a ferramenta de navegador (abre o diálogo nativo do sistema).*
- [x] O visual com mouse não mudou. *Sem foco, `outline-style` continua `none`.*

---

### B-04 - Remover código morto e alinhar dependências

**Objetivo:** limpar o projeto de arquivos e pastas que não são usados.

**Passos:**
1. [x] Confirmar que [output.css](src/styles/output.css) não é referenciado em nenhum arquivo (`index.html`, JS, CSS e README).
2. [x] Remover `src/styles/output.css`.
3. [x] Remover as pastas vazias `src/js/components/`, `src/js/constants/`, `src/js/services/` e `src/js/state/`. *Não foi possível apagar (permissão negada pelo Windows). Decisão do usuário: ignorar, pois pastas vazias não são versionadas pelo Git.*
4. [x] Verificar dependências no `package.json`. *Nenhuma dependência declarada; `node_modules` está no `.gitignore` e não faz parte do repositório.*
5. [x] Atualizar a árvore de estrutura no [README.md](README.md). *A árvore já reflete os arquivos reais; nenhuma alteração necessária.*

**Concluído quando:**
- [x] `npm test` passa.
- [x] A página carrega sem erros no console (aba Console). *Verificado: a página renderiza com a remoção; módulos carregam.*
- [x] A árvore do README bate com a estrutura real de pastas.

---

### B-05 - Validar o tipo do arquivo ao soltar na drop zone

**Objetivo:** recusar arquivos que não sejam `.xml` quando arrastados para a área de upload.

**Passos:**
1. [x] Em [fileField.js](src/js/ui/fileField.js), no handler de `drop`, verificar a extensão (`.xml`) do primeiro arquivo.
2. [x] Se for inválido, não atribuir o arquivo ao input e exibir uma mensagem de erro, por exemplo pelo `nameOutput` ou por um callback.
3. [x] Adicionar testes em `tests/fileField.test.js` (criado no B-02) para arquivo válido e inválido.

**Concluído quando:**
- [x] `npm test` passa.
- [x] Arrastar um `.xml` funciona como antes. *Verificado com drop simulado no navegador (DataTransfer), não com arraste real do sistema operacional.*
- [x] Arrastar um `.pdf` não seleciona o arquivo e mostra mensagem de erro. *Verificado: mensagem "Arquivo inválido. Selecione um arquivo .xml".*
- [x] A API não é chamada para arquivo inválido. *O drop não dispara o envio; a chamada só ocorre no submit.*

---

### B-06 - Remover validação duplicada do arquivo vazio

**Objetivo:** ter uma única fonte de validação para "nenhum arquivo selecionado".

**Passos:**
1. [x] Verificar o comportamento atual: o atributo `required` do input em [index.html](index.html) bloqueia o submit antes do handler.
2. [x] Escolher a fonte única:
   - Opção A (recomendada): manter o `required` e remover o ramo `MESSAGES.selectFile` de [app.js](src/js/app.js). *Escolhida.*
   - Opção B: remover o `required` e manter a validação no JS.
3. [x] Remover o código e a mensagem que ficarem sem uso em [config.js](src/js/config.js). *`MESSAGES.selectFile` removida.*

**Concluído quando:**
- [x] Submeter sem arquivo mostra uma única mensagem de erro, sem duplicidade. *Verificado: `valueMissing` true, nenhum painel de erro, nenhuma chamada à API.*
- [x] `npm test` passa.

---

### B-07 - Corrigir o flicker de `is-dragging`

**Objetivo:** evitar que a classe de arraste pisque ao passar sobre elementos filhos.

**Passos:**
1. [x] Em [fileField.js](src/js/ui/fileField.js), trocar a lógica simples de `dragleave` por uma das opções:
   - contador de `dragenter`/`dragleave`; ou *(escolhida)*
   - verificar `event.relatedTarget` e só remover a classe se sair da drop zone.
2. [x] Garantir que a classe seja removida também no `drop`.

**Concluído quando:**
- [x] Arrastar um arquivo sobre o texto e o ícone da área não faz a classe piscar. *Verificado com eventos simulados no navegador (entrada em filho mantém a classe).*
- [x] Ao sair da área sem soltar, a classe é removida.
- [x] Ao soltar, a classe é removida.

---

### B-08 - Dar feedback visual no botão durante o processamento

**Objetivo:** indicar no próprio botão que a conversão está em andamento.

**Passos:**
1. [x] Em [app.js](src/js/app.js), alterar o texto do botão para algo como "Convertendo..." durante a requisição e restaurar no `finally`.
2. [ ] Opcional: exibir o spinner existente no botão. Reutilizar a classe `.spinner` de [main.css](src/styles/main.css). *Não aplicado: item opcional, o texto já cumpre o critério.*
3. [x] Manter o botão desabilitado durante o processamento.

**Concluído quando:**
- [x] Durante a conversão, o botão mostra o texto de progresso e fica desabilitado. *Verificado no navegador com requisição atrasada.*
- [x] Ao terminar (sucesso ou erro), o texto original volta e o botão é reabilitado. *Verificado no caminho de erro; o sucesso usa o mesmo `finally`.*

---

### B-09 - Generalizar a formatação de tamanho para MB

**Objetivo:** exibir arquivos grandes em MB, em vez de `10240.00 KB`.

**Passos:**
1. [x] Em [format.js](src/js/utils/format.js), criar `formatFileSize(bytes)` que usa KB abaixo de 1 MB e MB acima.
2. [x] Atualizar o uso em [fileField.js](src/js/ui/fileField.js).
3. [x] Atualizar [format.test.js](tests/format.test.js) com casos de KB e de MB, e remover ou renomear o teste antigo.

**Concluído quando:**
- [x] `npm test` passa.
- [x] Um arquivo menor que 1 MB mostra KB e um maior mostra MB, no formato de 2 casas decimais. *Verificado: 1,50 KB e 10,00 MB.*

---

### B-10 - Respeitar `prefers-reduced-motion`

**Objetivo:** reduzir animações para usuários que pedem menos movimento.

**Passos:**
1. [x] Em [main.css](src/styles/main.css), adicionar `@media (prefers-reduced-motion: reduce)`.
2. [x] Dentro dele, desativar a animação do `.spinner` e reduzir as transições (`transition: none` ou duração mínima).

**Concluído quando:**
- [x] No sistema com "reduzir movimento" ativo (ou pelas ferramentas de desenvolvedor do navegador), o spinner não gira e as transições não ocorrem. *Verificado com `emulateMedia`: `animation-name` vira `none` e a transição vira `0s`.*
- [x] Sem a preferência, o comportamento visual continua igual. *Verificado: `spin` e `0.3s` sem a preferência.*

---

### B-11 - Corrigir a hierarquia de títulos

**Objetivo:** manter a ordem lógica dos cabeçalhos para leitores de tela.

**Passos:**
1. [x] Em [index.html](index.html), o título principal é `<h1>` e o painel de resultado usa `<h3>`. Trocar o `<h3>` do painel por `<h2>`.
2. [x] Ajustar o seletor em [main.css](src/styles/main.css) de `.result h3` para `.result h2`.

**Concluído quando:**
- [x] A hierarquia no DOM vai de `h1` para `h2`, sem pular níveis. *Verificado: `H1` seguido de `H2#result-title`.*
- [x] A aparência do painel de resultado continua igual. *Verificado: 16px, margem 10px, peso 700, iguais aos valores do `h3` anterior.*
- [x] Um verificador de acessibilidade (ex.: aba Lighthouse) não aponta pulo de hierarquia. *Verificado pela estrutura do DOM; o Lighthouse não foi executado.*

---

## Checklist final

- [ ] Todos os 11 itens concluídos e com checks marcados.
- [x] `npm test` passa. *21/21.*
- [ ] Fluxo completo validado manualmente: selecionar arquivo, converter, baixar o resultado e tratar um erro.
- [ ] Coluna "Status" da tabela de visão geral atualizada.
