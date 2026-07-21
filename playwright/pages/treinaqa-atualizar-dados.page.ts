import { expect, type Locator, type Page } from '@playwright/test';

export type DadosAtualizarTreinaQa = {
  nome?: string;
  email?: string;
  celular?: string;
  rua?: string;
  numeroCasa?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
};

/**
 * PAGE treinaQA — Atualizar dados (estilo JR)
 * 1) ELEMENTOS no topo
 * 2) FUNÇÕES embaixo
 */
export class TreinaQaAtualizarDadosPage {
  // =========================================================
  // ELEMENTOS DA TELA
  // =========================================================

  // --- id ---
  private readonly paginaAtualizar: Locator; // #view-atualizar
  private readonly form: Locator; // #formAtualizarDados
  private readonly campoNome: Locator; // #nomeEdit
  private readonly campoEmail: Locator; // #email
  private readonly campoCelular: Locator; // #telefone
  private readonly campoCpf: Locator; // #cpf (desabilitado)
  private readonly campoRua: Locator; // #rua
  private readonly campoNumeroCasa: Locator; // #numeroCasa
  private readonly campoBairro: Locator; // #bairro
  private readonly campoCidade: Locator; // #cidade
  private readonly campoEstado: Locator; // #estado
  private readonly botaoSalvar: Locator; // #button
  private readonly botaoCancelar: Locator; // #linkCancelar
  private readonly botaoVoltar: Locator; // #voltarAtualizar
  private readonly menuAtualizar: Locator; // #menuAtualizar
  private readonly botaoEditarHome: Locator; // #botaoEditar
  private readonly modalSucesso: Locator; // #modalAtualizarSucesso
  private readonly botaoOkModal: Locator; // #botaoOkAtualizar
  private readonly paginaHome: Locator; // #view-home

  // --- cssSelector ---
  private readonly paginaAtualizarCy: Locator; // [data-cy="paginaAtualizarDados"]
  private readonly botaoSalvarCy: Locator; // [data-cy="botaoSalvar"]
  private readonly menuAtualizarCy: Locator; // [data-cy="menu_atualizar_dados"]

  // --- xpath ---
  private readonly botaoSalvarXpath: Locator;

  public constructor(private readonly page: Page) {
    this.paginaAtualizar = this.page.locator('#view-atualizar');
    this.form = this.page.locator('#formAtualizarDados');
    this.campoNome = this.page.locator('#nomeEdit');
    this.campoEmail = this.page.locator('#email');
    this.campoCelular = this.page.locator('#telefone');
    this.campoCpf = this.page.locator('#cpf');
    this.campoRua = this.page.locator('#rua');
    this.campoNumeroCasa = this.page.locator('#numeroCasa');
    this.campoBairro = this.page.locator('#bairro');
    this.campoCidade = this.page.locator('#cidade');
    this.campoEstado = this.page.locator('#estado');
    this.botaoSalvar = this.page.locator('#button');
    this.botaoCancelar = this.page.locator('#linkCancelar');
    this.botaoVoltar = this.page.locator('#voltarAtualizar');
    this.menuAtualizar = this.page.locator('#menuAtualizar');
    this.botaoEditarHome = this.page.locator('#botaoEditar');
    this.modalSucesso = this.page.locator('#modalAtualizarSucesso');
    this.botaoOkModal = this.page.locator('#botaoOkAtualizar');
    this.paginaHome = this.page.locator('#view-home');

    this.paginaAtualizarCy = this.page.locator('[data-cy="paginaAtualizarDados"]');
    this.botaoSalvarCy = this.page.locator('[data-cy="botaoSalvar"]');
    this.menuAtualizarCy = this.page.locator('[data-cy="menu_atualizar_dados"]');

    this.botaoSalvarXpath = this.page.locator("xpath=//button[@id='button' and @data-cy='botaoSalvar']");
  }

  // =========================================================
  // FUNÇÕES
  // =========================================================

  public async abrirPeloMenu(): Promise<void> {
    await expect(this.menuAtualizar.or(this.menuAtualizarCy)).toBeVisible({ timeout: 20000 });
    await this.menuAtualizar.click();
    await this.validarTelaVisivel();
  }

  public async abrirPeloBotaoEditar(): Promise<void> {
    await expect(this.botaoEditarHome).toBeVisible({ timeout: 20000 });
    await this.botaoEditarHome.click();
    await this.validarTelaVisivel();
  }

  public async validarTelaVisivel(): Promise<void> {
    await expect(this.paginaAtualizar.or(this.paginaAtualizarCy)).toBeVisible({ timeout: 20000 });
    await expect(this.form).toBeVisible();
  }

  public async validarCpfDesabilitado(): Promise<void> {
    await expect(this.campoCpf).toBeDisabled();
  }

  public async validarCamposPreenchidos(): Promise<void> {
    await expect(this.campoNome).not.toHaveValue('');
    await expect(this.campoEmail).not.toHaveValue('');
    await expect(this.campoCelular).not.toHaveValue('');
    await expect(this.campoCpf).not.toHaveValue('');
    await expect(this.campoRua).not.toHaveValue('');
    await expect(this.campoNumeroCasa).not.toHaveValue('');
    await expect(this.campoBairro).not.toHaveValue('');
    await expect(this.campoCidade).not.toHaveValue('');
    await expect(this.campoEstado).not.toHaveValue('');
  }

  public async preencherNome(nome: string): Promise<void> {
    await this.campoNome.fill(nome);
  }

  public async preencherEmail(email: string): Promise<void> {
    await this.campoEmail.fill(email);
  }

  public async preencherCelular(celular: string): Promise<void> {
    await this.campoCelular.fill('');
    await this.campoCelular.pressSequentially(celular.replace(/\D/g, ''), { delay: 20 });
  }

  public async preencherRua(rua: string): Promise<void> {
    await this.campoRua.fill(rua);
  }

  public async preencherNumeroCasa(numero: string): Promise<void> {
    await this.campoNumeroCasa.fill(numero);
  }

  public async preencherBairro(bairro: string): Promise<void> {
    await this.campoBairro.fill(bairro);
  }

  public async preencherCidade(cidade: string): Promise<void> {
    await this.campoCidade.fill(cidade);
  }

  public async selecionarEstado(uf: string): Promise<void> {
    await this.campoEstado.selectOption(uf);
  }

  public async preencherDados(dados: DadosAtualizarTreinaQa): Promise<void> {
    if (dados.nome) await this.preencherNome(dados.nome);
    if (dados.email) await this.preencherEmail(dados.email);
    if (dados.celular) await this.preencherCelular(dados.celular);
    if (dados.rua) await this.preencherRua(dados.rua);
    if (dados.numeroCasa) await this.preencherNumeroCasa(dados.numeroCasa);
    if (dados.bairro) await this.preencherBairro(dados.bairro);
    if (dados.cidade) await this.preencherCidade(dados.cidade);
    if (dados.estado) await this.selecionarEstado(dados.estado);
  }

  public async clicarSalvar(): Promise<void> {
    const botao = this.botaoSalvar.or(this.botaoSalvarCy);
    await expect(botao).toBeEnabled({ timeout: 20000 });
    await botao.click();
  }

  public async validarModalSucesso(): Promise<void> {
    await expect(this.modalSucesso).toBeVisible({ timeout: 15000 });
    await expect(this.page.locator('[data-cy="textoModalAtualizar"]')).toContainText(
      /Dados atualizado com sucesso/i,
    );
  }

  public async confirmarModalSucesso(): Promise<void> {
    await expect(this.botaoOkModal).toBeVisible();
    await this.botaoOkModal.click();
    await expect(this.paginaHome.or(this.page.locator('[data-cy="paginaDados"]'))).toBeVisible({
      timeout: 20000,
    });
  }

  public async clicarCancelar(): Promise<void> {
    await this.botaoCancelar.click();
  }

  public async clicarVoltar(): Promise<void> {
    await this.botaoVoltar.click();
  }
}
