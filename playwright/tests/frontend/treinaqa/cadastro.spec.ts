import { test } from '@playwright/test';

import { treinaQaCadastroData } from '../../../fixtures/treinaqa-cadastro.data.js';
import {
  abrirTelaCadastro,
  cadastrarUsuarioComSucesso,
  validarCenarioErroCampo,
  validarEmailJaCadastrado,
} from '../../../steps/treinaqa-cadastro.steps.js';

/**
 * treinaQA — Cadastro de usuário
 * Cobre regras de negócio / erros de validação implementados no site.
 */
test.describe('treinaQA — Cadastro (regras de negócio / erros)', () => {
  for (const cenario of treinaQaCadastroData.cenariosErro) {
    test(`erro: ${cenario.id}`, async ({ page }) => {
      await abrirTelaCadastro(page);
      await validarCenarioErroCampo(page, cenario);
    });
  }

  test('erro: email já cadastrado (API 409)', async ({ page }) => {
    await abrirTelaCadastro(page);
    await validarEmailJaCadastrado(page);
  });

  test('sucesso: cadastrar usuário válido', async ({ page }) => {
    await abrirTelaCadastro(page);
    await cadastrarUsuarioComSucesso(page);
  });
});
