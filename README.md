# DSpace Converter UI

Interface web para enviar um `input-forms.xml` do DSpace 5 e baixar o resultado convertido para o DSpace 9.

## Requisitos

- Node.js 18+ (para rodar o Vite e os testes)
- API de conversão rodando em `http://localhost:3000` (endpoint `POST /api/v1/conversions`)

## Como executar

```bash
npm install
cp .env.example .env   # no Windows: copy .env.example .env
npm run dev            # desenvolvimento, abre em http://localhost:5173
```

Para gerar a versão de produção em `dist/` e visualizá-la:

```bash
npm run build
npm run preview
```

## Configuração

Toda configuração do ambiente fica no arquivo `.env` (não versionado). Use `.env.example` como modelo:

| Variável       | Descrição                                   |
|----------------|---------------------------------------------|
| `VITE_API_URL` | URL do endpoint de conversão da API         |

O Vite lê o `.env` no build e injeta as variáveis com prefixo `VITE_` em `import.meta.env`. Se `VITE_API_URL` estiver ausente, a aplicação falha com uma mensagem clara no console.

**Atenção:** tudo que tem prefixo `VITE_` vai para o JavaScript entregue ao navegador e fica visível para qualquer pessoa. Não coloque chaves secretas nele; segredos devem ficar no lado do servidor.

## Testes

```bash
npm test
```

## Estrutura

```
index.html                  Marcação da página
.env.example                Modelo das variáveis de ambiente
src/
  styles/main.css           Estilos (cores e transições como variáveis CSS)
  js/
    app.js                  Ponto de entrada: conecta os elementos da página aos módulos
    config.js               Leitura da URL da API (readApiUrl), nome do arquivo baixado e mensagens da interface
    api/
      conversionClient.js   Chamada HTTP à API e tratamento de erros (ConversionError)
    ui/
      fileField.js          Seleção de arquivo por clique ou arraste, com nome e tamanho
      resultPanel.js        Estados de carregamento, sucesso e erro, e link de download
    utils/
      format.js             Formatação de tamanho de arquivo
tests/                      Testes unitários (node:test)
```

## Autoria

© 2026 Lucas Matos. Criador do DSpace Converter.

## Princípios

- **Separação de responsabilidades:** a comunicação com a API não conhece o DOM; os componentes de UI não conhecem a API.
- **Injeção de dependências:** `createFileField` e `createResultPanel` recebem os elementos como parâmetros; `convertInputForms` recebe `apiUrl` e `fetchFn` em um objeto de opções, o que permite testá-los sem navegador nem servidor.
- **Configuração externa:** URLs e outros valores de ambiente ficam no `.env`, nunca no código. Textos e nomes fixos ficam em `src/js/config.js`.
- **Dependências mínimas:** o runtime usa apenas HTML, CSS e JavaScript nativos; o Vite é usado somente em desenvolvimento e build.
