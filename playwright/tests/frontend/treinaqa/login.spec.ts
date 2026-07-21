import { test } from '@playwright/test';

import {
  abrirTelaLogin,
  realizarLoginValido,
  tentarLoginInvalido,
} from '../../../steps/treinaqa-login.steps.js';

/**
 * treinaQA — Login
 * Fixture: treinaqa-login.data.ts
 * Steps: treinaqa-login.steps.ts
 * Page: treinaqa-login.page.ts
 */
test.describe('treinaQA — Login', () => {
  test('deve fazer login com usuário válido e ir para a home', async ({ page }) => {
    await abrirTelaLogin(page);
    await realizarLoginValido(page);
  });

  test('deve exibir erro ao tentar login inválido', async ({ page }) => {
    await abrirTelaLogin(page);
    await tentarLoginInvalido(page);
  });
});
