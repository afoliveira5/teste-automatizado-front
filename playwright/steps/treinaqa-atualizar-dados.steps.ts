import type { Page } from '@playwright/test';
import { test } from '@playwright/test';

import { treinaQaAtualizarDadosData } from '../fixtures/treinaqa-atualizar-dados.data.js';
import { TreinaQaAtualizarDadosPage } from '../pages/treinaqa-atualizar-dados.page.js';
import { TreinaQaLoginPage } from '../pages/treinaqa-login.page.js';

export async function loginEAbrirAtualizarDados(page: Page): Promise<void> {
  const login = new TreinaQaLoginPage(page);
  const atualizar = new TreinaQaAtualizarDadosPage(page);
  const { email, senha } = treinaQaAtualizarDadosData.login;

  await test.step('Login no treinaQA', async () => {
    await login.abrir();
    await login.fazerLogin(email, senha);
    await login.validarHomeAposLogin();
  });

  await test.step('Abrir Atualizar dados pelo menu', async () => {
    await atualizar.abrirPeloMenu();
    await atualizar.validarCpfDesabilitado();
    await atualizar.validarCamposPreenchidos();
  });
}

export async function alterarESalvarDados(page: Page): Promise<void> {
  const atualizar = new TreinaQaAtualizarDadosPage(page);
  const dados = treinaQaAtualizarDadosData.dadosNovos;

  await test.step('Alterar dados e salvar', async () => {
    await atualizar.preencherDados({
      nome: dados.nome,
      rua: dados.rua,
      numeroCasa: dados.numeroCasa,
      bairro: dados.bairro,
      cidade: dados.cidade,
      estado: dados.estado,
    });
    await atualizar.clicarSalvar();
    await atualizar.validarModalSucesso();
  });
}

export async function confirmarSucessoEVoltarHome(page: Page): Promise<void> {
  const atualizar = new TreinaQaAtualizarDadosPage(page);

  await test.step('Confirmar modal e voltar para a home', async () => {
    await atualizar.confirmarModalSucesso();
  });
}
