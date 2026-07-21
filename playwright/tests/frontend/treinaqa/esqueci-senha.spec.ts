import { test } from '@playwright/test';

import {
  abrirTelaEsqueciSenha,
  solicitarRecuperacaoSenha,
} from '../../../steps/treinaqa-esqueci-senha.steps.js';

/**
 * treinaQA — Esqueci a senha
 * Fixture: treinaqa-esqueci-senha.data.ts
 * Steps: treinaqa-esqueci-senha.steps.ts
 * Page: treinaqa-esqueci-senha.page.ts
 */
test.describe('treinaQA — Esqueci a senha', () => {
  test('deve solicitar recuperação de senha com e-mail válido', async ({ page }) => {
    await abrirTelaEsqueciSenha(page);
    await solicitarRecuperacaoSenha(page);
  });
});
