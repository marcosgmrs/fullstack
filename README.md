<div align="center">

<a href="https://fullstack.os.eti.br">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/marca/banner-claro.png">
    <img src="docs/marca/banner-escuro.png" alt="fullstack≡ — Do navegador ao banco, com sistemas reais." width="100%">
  </picture>
</a>

<br><br>

<a href="https://fullstack.os.eti.br"><img src="https://img.shields.io/badge/fullstack.os.eti.br-0a0a0a?style=for-the-badge&logo=googlechrome&logoColor=38bdf8" alt="Site"/></a>
<a href="https://github.com/marcosgmrs/fullstack/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/marcosgmrs/fullstack/ci.yml?style=for-the-badge&label=CI&labelColor=0a0a0a&color=38bdf8" alt="CI"/></a>
<a href="https://marc.os.eti.br"><img src="https://img.shields.io/badge/feito_por-marc.os-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=c8b560" alt="marc.os"/></a>

</div>

## O que é

**Full-stack na prática**: estudos livres, em português, de desenvolvimento full-stack a partir de
sistemas que estão em produção no serviço público do Rio de Janeiro.

- **Intranet SEDSODH:** Angular 22, NestJS, PostgreSQL e Docker, com login pelo Active Directory,
  permissões por grupo e integrações com GLPI, Zabbix e um servidor de PDF.
- **OPI API e OPI-RJ:** Python com FastAPI coletando indicadores públicos, snapshots imutáveis,
  testes de contrato e um portal em React com o mapa dos 92 municípios.

**Para quem sabe HTML e CSS.** O primeiro módulo ensina JavaScript, terminal e o primeiro
servidor (uma página que busca dados num servidor Node escrito por você). Depois vêm os
fundamentos (HTTP, REST, Git, TypeScript, SQL), oito módulos que saem desses sistemas e dois de
tendências de mercado (OpenAPI, Playwright, OpenTelemetry, OWASP, IA no produto com RAG, OIDC e
passkeys, Kubernetes e serverless): 12 módulos e 52 aulas. Toda aula abre com um resumo
**em uma frase**, sem jargão, e cada módulo diz o seu nível. Além das aulas, uma página de
**Decisões** no formato ADR, **A pilha** com as ferramentas camada por camada e um glossário que
começa do zero (variável, função, servidor, JSON...).

Nada de endereço interno, nome de servidor ou credencial: o conteúdo é público e um teste confere.

```bash
curl fullstack.os.eti.br             # a trilha, no terminal
curl fullstack.os.eti.br/aula/1-1    # uma aula inteira em texto
curl fullstack.os.eti.br/decisoes    # as decisões de arquitetura
```

## Recursos

| Recurso | De onde veio |
|---|---|
| Tema claro e escuro sem "piscar", tamanho do texto e alto contraste | portfólio marc.os, Intranet SEDSODH |
| Busca em tudo com <kbd>Ctrl</kbd> <kbd>K</kbd> (aulas, decisões, glossário, pilha) | Intranet SEDSODH |
| Progresso das aulas salvo no navegador, "continuar de onde parei" | vibecoding |
| Prévia de cada aula no WhatsApp e LinkedIn, via middleware na Vercel | OPI-RJ |
| Cartão, aulas e decisões no terminal (`curl`), `sitemap.xml` gerado dos dados | portfólio marc.os |
| Testes que funcionam como contrato do conteúdo (inclusive "nada interno publicado") | OPI API |
| CI a cada push e verificação semanal de links | OPI API, portfólio |
| Content-Security-Policy sem script inline | portfólio, vibecoding |
| Identidade visual própria, da família os.eti.br | [`docs/IDENTIDADE.md`](docs/IDENTIDADE.md) |

## Stack

**Angular 22** (standalone, signals, sem zone.js) · CSS puro com variáveis · **Vitest** ·
**Vercel** (hospedagem e middleware gerado com esbuild) · **GitHub Actions**.

## Rodando

```bash
npm install
npm start                 # http://localhost:4200
npm test                  # testes (Vitest)
npx ng build              # build de produção em dist/
npm run middleware        # regera o middleware.js a partir de src/borda/borda.ts
```

## Onde editar

| Quero mudar... | Arquivo |
|---|---|
| Aulas e módulos | `src/app/dados/curso.data.ts` |
| Decisões (ADR) | `src/app/dados/decisoes.data.ts` |
| A pilha | `src/app/dados/ferramentas.data.ts` |
| Glossário | `public/assets/glossario.json` |
| Middleware (prévias, curl, sitemap) | `src/borda/borda.ts`, depois `npm run middleware` |
| Cores e tipografia | `src/styles.css` (tokens no topo) |

Depois de mexer no conteúdo, rode `npm test`: os testes avisam se um id repetiu, se o HTML ficou
quebrado, se uma decisão aponta para aula inexistente ou se apareceu um IP interno.

Contexto para continuar o projeto com um agente: [`.claude/CLAUDE.md`](.claude/CLAUDE.md).
