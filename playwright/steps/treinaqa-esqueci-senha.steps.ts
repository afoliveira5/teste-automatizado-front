import type { Page } from '@playwright/test';
import { test } from '@playwright/test';

import { treinaQaEsqueciSenhaData } from '../fixtures/treinaqa-esqueci-senha.data.js';
import { TreinaQaEsqueciSenhaPage } from '../pages/treinaqa-esqueci-senha.page.js';
import { abrirTelaLogin, irParaEsqueciSenhaPeloLogin } from './treinaqa-login.steps.js';

export async function abrirTelaEsqueciSenha(page: Page): Promise<void> {
  await abrirTelaLogin(page);
  await irParaEsqueciSenhaPeloLogin(page);

  const esqueci = new TreinaQaEsqueciSenhaPage(page);
  await test.step('Validar tela Esqueci a senha', async () => {
    await esqueci.validarTelaVisivel();
  });
}

export async function solicitarRecuperacaoSenha(page: Page): Promise<void> {
  const esqueci = new TreinaQaEsqueciSenhaPage(page);
  const email = treinaQaEsqueciSenhaData.emailRecuperacao;

  await test.step('Informar e-mail e enviar recuperação', async () => {
    await esqueci.solicitarRecuperacao(email);
    await esqueci.validarToastSucesso();
  });
}
