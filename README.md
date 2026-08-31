# Franguinn & Hamburguinn

Site institucional responsivo das marcas Franguinn e Hamburguinn, construído
com Vite, HTML semântico, CSS e JavaScript modular, sem framework de interface.

## Estado do projeto

- Home e páginas de Franguinn, Hamburguinn, Cardápio, Sobre e Contato concluídas.
- Build compatível com domínio próprio, GitHub User Pages e qualquer nome de
  repositório em GitHub Project Pages.
- Carregamento progressivo de mídia, skeletons, transições curtas e suporte a
  `prefers-reduced-motion`.
- WhatsApp protegido contra números fictícios: os controles só são habilitados
  quando os números oficiais são configurados.
- Qualidade automatizada com Biome, HTML Validate, Knip, Arch Contract,
  Dependency Cruiser, Vitest, Stryker e Playwright.
- Observabilidade local com Web Vitals e captura de erros; Sentry e endpoint de
  telemetria são opcionais e permanecem desligados por padrão.

## Rodar localmente

Requer Node.js 20.19 ou mais recente.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

O endereço local padrão é `http://localhost:5173`.

## Dados que precisam ser reais

Preencha `.env.local` somente com números confirmados, incluindo país e DDD,
sem espaços ou símbolos:

```dotenv
VITE_WHATSAPP_FRANGUINN=55DDDNUMERO
VITE_WHATSAPP_HAMBURGUINN=55DDDNUMERO
```

Confirme também o cardápio, ingredientes, preços, horário, bairros atendidos e
prazo de entrega conforme [CONFIGURACAO_ANTES_DE_PUBLICAR.md](CONFIGURACAO_ANTES_DE_PUBLICAR.md).

## Verificação completa

```bash
npm run format:check
npm run lint
npm run test:coverage
npm run build
npm run test:e2e
```

O teste de mutação é mais demorado e pode ser executado separadamente:

```bash
npm run test:mutation
```

## Publicar no GitHub Pages

O caminho-base é detectado automaticamente a partir de `GITHUB_REPOSITORY`.
Não edite `vite.config.js` ao mudar o nome do repositório.

1. Envie todos os arquivos para a branch `main`.
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment → Source**, escolha **GitHub Actions**.
4. Em **Settings → Secrets and variables → Actions → Variables**, cadastre
   `VITE_WHATSAPP_FRANGUINN` e `VITE_WHATSAPP_HAMBURGUINN` com os números reais.
5. Abra a aba **Actions** e aguarde o workflow **Deploy to GitHub Pages** ficar verde.

A tela em HTML sem estilos ocorre quando Pages publica a branch diretamente ou
quando o build usa o nome de outro repositório. O workflow e a base automática
corrigem os dois pontos.

## Observabilidade sem cobrança obrigatória

Sem variáveis extras, métricas e erros ficam disponíveis apenas durante a sessão
em `window.__SITE_OBSERVABILITY__`. Para integrar um serviço depois, configure:

- `VITE_SENTRY_DSN`: ativa Sentry, se você já tiver um projeto/plano gratuito.
- `VITE_OBSERVABILITY_ENDPOINT`: endpoint próprio ou coletor compatível.
- `VITE_OBSERVABILITY_SAMPLE_RATE`: número entre `0` e `1`; o padrão `0` não envia dados.

Datadog e New Relic não são ativados automaticamente porque exigem conta externa
e podem gerar cobrança. O endpoint neutro permite conectá-los futuramente sem
acoplar a interface a um fornecedor.

## Estrutura principal

```text
index.html                 Home
franguinn/index.html       Página e cardápio Franguinn
hamburguinn/index.html     Página e cardápio Hamburguinn
cardapio/index.html        Visão conjunta
sobre/index.html           Apresentação das marcas
contato/index.html         Canais e informações operacionais
src/js/                    Comportamento modular
src/styles/                Design system, páginas e movimento
public/assets/             Imagens, mascotes e vídeos
tests/                     Testes unitários e de integração
e2e/                       Testes Playwright e acessibilidade
```
