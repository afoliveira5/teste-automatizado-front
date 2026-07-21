import type { Page } from '@playwright/test';
import { test } from '@playwright/test';

import { treinaQaCadastroData } from '../fixtures/treinaqa-cadastro.data.js';
import {
  TreinaQaCadastroPage,
  type CampoCadastro,
} from '../pages/treinaqa-cadastro.page.js';

export async function abrirTelaCadastro(page: Page): Promise<void> {
  const cadastro = new TreinaQaCadastroPage(page);
  await test.step('Abrir tela de cadastro pelo login', async () => {
    await cadastro.abrirPeloLogin();
  });
}

export async function preencherCadastroValido(page: Page): Promise<void> {
  const cadastro = new TreinaQaCadastroPage(page);
  const dados = treinaQaCadastroData.dadosValidos();

  await test.step('Preencher formulário com dados válidos', async () => {
    await cadastro.preencherFormularioCompleto(dados);
    await cadastro.validarBotaoCadastrarHabilitado();
  });
}

type CenarioErro = (typeof treinaQaCadastroData.cenariosErro)[number];

export async function validarCenarioErroCampo(page: Page, cenario: CenarioErro): Promise<void> {
  const cadastro = new TreinaQaCadastroPage(page);
  const base = treinaQaCadastroData.dadosValidos();
  const modo = 'modo' in cenario && cenario.modo === 'forcar' ? 'forcar' : 'normal';

  await test.step(`Regra: ${cenario.id}`, async () => {
    await cadastro.preencherFormularioCompleto(base);
    await cadastro.aplicarValorNoCampo(cenario.campo as CampoCadastro, cenario.valor, modo);
    await cadastro.validarMensagemErroCampo(cenario.campo as CampoCadastro, cenario.mensagem);
    await cadastro.validarBotaoCadastrarDesabilitado();
  });
}

export async function validarEmailJaCadastrado(page: Page): Promise<void> {
  const cadastro = new TreinaQaCadastroPage(page);
  const dados = treinaQaCadastroData.dadosValidos();
  dados.email = treinaQaCadastroData.emailJaCadastrado;

  await test.step('Tentar cadastrar e-mail já existente', async () => {
    await cadastro.preencherFormularioCompleto(dados);
    await cadastro.validarBotaoCadastrarHabilitado();
    await cadastro.clicarCadastrar();
    await cadastro.validarToast(/E-mail já cadastrado/i);
    await cadastro.validarMensagemErroCampo('emailCadastro', 'E-mail já cadastrado.');
  });
}

export async function cadastrarUsuarioComSucesso(page: Page): Promise<void> {
  const cadastro = new TreinaQaCadastroPage(page);
  const dados = treinaQaCadastroData.dadosValidos();

  await test.step('Cadastrar usuário válido com sucesso', async () => {
    await cadastro.preencherFormularioCompleto(dados);
    await cadastro.validarBotaoCadastrarHabilitado();
    await cadastro.clicarCadastrar();
    await cadastro.validarModalSucesso();
  });
}
