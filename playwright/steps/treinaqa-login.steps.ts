import type { Page } from '@playwright/test';
import { test } from '@playwright/test';

import { treinaQaLoginData } from '../fixtures/treinaqa-login.data.js';
import { TreinaQaLoginPage } from '../pages/treinaqa-login.page.js';

export async function abrirTelaLogin(page: Page): Promise<void> {
  const login = new TreinaQaLoginPage(page);
  await test.step('Abrir tela de login do treinaQA', async () => {
    await login.abrir();
  });
}

export async function realizarLoginValido(page: Page): Promise<void> {
  const login = new TreinaQaLoginPage(page);
  const { email, senha } = treinaQaLoginData.usuarioValido;

  await test.step('Preencher e-mail e senha válidos e entrar', async () => {
    await login.fazerLogin(email, senha);
    await login.validarHomeAposLogin();
  });
}

export async function tentarLoginInvalido(page: Page): Promise<void> {
  const login = new TreinaQaLoginPage(page);
  const { email, senha } = treinaQaLoginData.usuarioInvalido;

  await test.step('Tentar login com credenciais inválidas', async () => {
    await login.fazerLogin(email, senha);
    await login.validarToastVisivel();
  });
}

export async function irParaEsqueciSenhaPeloLogin(page: Page): Promise<void> {
  const login = new TreinaQaLoginPage(page);
  await test.step('Clicar em Esqueci a senha', async () => {
    await login.clicarEsqueciSenha();
  });
}
