import { test } from '@playwright/test';

import {
  alterarESalvarDados,
  confirmarSucessoEVoltarHome,
  loginEAbrirAtualizarDados,
} from '../../../steps/treinaqa-atualizar-dados.steps.js';

/**
 * treinaQA — Atualizar dados
 * Fixture: treinaqa-atualizar-dados.data.ts
 * Steps: treinaqa-atualizar-dados.steps.ts
 * Page: treinaqa-atualizar-dados.page.ts
 */
test.describe('treinaQA — Atualizar dados', () => {
  test('deve abrir formulário preenchido, salvar e voltar para a home', async ({ page }) => {
    await loginEAbrirAtualizarDados(page);
    await alterarESalvarDados(page);
    await confirmarSucessoEVoltarHome(page);
  });
});
