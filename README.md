# teste-automatizado-front

Automação **Playwright FRONT** do **treinaQA** (somente UI).

Este repositório **não** contém o site. Os testes apontam para um treinaQA já rodando.

---

## Repositório do app (treinaQA + host)

O site e a API usados por estes testes ficam no projeto local:

- Pasta (mesmo workspace): `../testes-automatizados-local`
- GitHub: https://github.com/afoliveira5/testes-automatizados-local  
  (o CI do front faz checkout deste repo.)

---

## Pré-requisito

Em outro terminal, suba o treinaQA pelo projeto local:

```bash
cd ../testes-automatizados-local
npm run treinaqa:start
```

Confirme: [http://localhost:3000](http://localhost:3000)

---

## Instalação

```bash
cd teste-automatizado-front
cp .env.example .env
npm install
npx playwright install chromium
```

Arquivo `.env`:

```env
TREINAQA_BASE_URL=http://localhost:3000
```

---

## Como rodar

### Toda a suíte

| Modo | Comando |
|------|---------|
| **Headless** (sem abrir navegador) | `npm run test:e2e` |
| **Headed** (navegador visível) | `npm run test:e2e:headed` |
| **Debug** (passo a passo) | `npm run test:e2e:debug` |
| **UI Mode** | `npm run test:e2e:ui` |

### Por fluxo (headed)

```bash
npm run test:e2e:login:headed
npm run test:e2e:cadastro:headed
npm run test:e2e:esqueci-senha:headed
npm run test:e2e:atualizar-dados:headed
```

### Por fluxo (headless)

```bash
npx playwright test --project=treinaqa playwright/tests/frontend/treinaqa/login.spec.ts
npx playwright test --project=treinaqa playwright/tests/frontend/treinaqa/cadastro.spec.ts
npx playwright test --project=treinaqa playwright/tests/frontend/treinaqa/esqueci-senha.spec.ts
npx playwright test --project=treinaqa playwright/tests/frontend/treinaqa/atualizar-dados.spec.ts
```

### Por fluxo (debug)

```bash
npx playwright test --debug --project=treinaqa playwright/tests/frontend/treinaqa/login.spec.ts
npx playwright test --debug --project=treinaqa playwright/tests/frontend/treinaqa/cadastro.spec.ts
```

Ou use o script da suíte:

```bash
npm run test:e2e:debug
```

---

## Relatório

```bash
npm run test:e2e:report
```

---

## Estrutura

```
playwright/
  pages/treinaqa-*.page.ts      → elementos + ações
  steps/treinaqa-*.steps.ts     → orquestra a page
  fixtures/treinaqa-*.data.ts   → massa de dados
  tests/frontend/treinaqa/      → specs
```

---

## CI

O GitHub Actions baixa o `testes-automatizados-local`, sobe o treinaQA e roda este front.
