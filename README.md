![QA E2E](https://github.com/lucaszsant/Atividade-QA-Gastrocore-CI/actions/workflows/qa-e2e.yml/badge.svg)

# QA GastroCore CI
# QA GastroCore CI

Projeto de automação de testes E2E utilizando Playwright e GitHub Actions.

## Objetivo

Validar os principais fluxos da aplicação GastroCore Lab através de testes automatizados.

**Ambiente:** https://lab.gastrocore.cesic.com.br/

## Tecnologias

- Playwright
- TypeScript
- GitHub Actions
- Node.js

## Executar localmente

Instalar dependências:

```bash
npm install
```

Executar testes:

```bash
npm test
```

Abrir relatório:

```bash
npm run report
```

## Estratégia da esteira CI

Os testes são executados automaticamente em cada push e pull request direcionados à branch main.
Também é possível iniciar a execução manualmente e escolher o navegador.
A esteira utiliza tentativas automáticas em caso de falha, screenshots e traces para facilitar a análise.
Os relatórios HTML são publicados como Artifacts e ficam disponíveis por 7 dias.

## Relatório

O relatório HTML é disponibilizado na aba Actions do GitHub.
