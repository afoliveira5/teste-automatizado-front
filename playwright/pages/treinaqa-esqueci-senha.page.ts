import { expect, type Locator, type Page } from '@playwright/test';

/**
 * PAGE treinaQA — Esqueci a senha (estilo JR)
 * 1) ELEMENTOS no topo
 * 2) FUNÇÕES embaixo
 */
export class TreinaQaEsqueciSenhaPage {
  // =========================================================
  // ELEMENTOS DA TELA
  // =========================================================

  // --- id ---
  private readonly paginaEsqueci: Locator; // #view-esqueci
  private readonly botaoVoltar: Locator; // #voltarEsqueci
  private readonly titulo: Locator; // #tituloEsqueciSenha
  private readonly form: Locator; // #formEsqueciSenha
  private readonly campoEmail: Locator; // #emailRecuperacao
  private readonly botaoEnviar: Locator; // #botaoEnviarRecuperacao
  private readonly toast: Locator; // #toastEsqueciSenha

  // --- cssSelector ---
  private readonly paginaEsqueciCy: Locator; // [data-cy="paginaEsqueciSenha"]
  private readonly campoEmailCy: Locator; // [data-cy="campoEmailRecuperacao"]
  private readonly botaoEnviarCy: Locator; // [data-cy="botaoEnviarRecuperacao"]

  // --- xpath ---
  private readonly botaoEnviarXpath: Locator;

  public constructor(private readonly page: Page) {
    this.paginaEsqueci = this.page.locator('#view-esqueci');
    this.botaoVoltar = this.page.locator('#voltarEsqueci');
    this.titulo = this.page.locator('#tituloEsqueciSenha');
    this.form = this.page.locator('#formEsqueciSenha');
    this.campoEmail = this.page.locator('#emailRecuperacao');
    this.botaoEnviar = this.page.locator('#botaoEnviarRecuperacao');
    this.toast = this.page.locator('#toastEsqueciSenha');

    this.paginaEsqueciCy = this.page.locator('[data-cy="paginaEsqueciSenha"]');
    this.campoEmailCy = this.page.locator('[data-cy="campoEmailRecuperacao"]');
    this.botaoEnviarCy = this.page.locator('[data-cy="botaoEnviarRecuperacao"]');

    this.botaoEnviarXpath = this.page.locator("xpath=//button[@id='botaoEnviarRecuperacao']");
  }

  // =========================================================
  // FUNÇÕES
  // =========================================================

  public async validarTelaVisivel(): Promise<void> {
    await expect(this.paginaEsqueci.or(this.paginaEsqueciCy)).toBeVisible({ timeout: 15000 });
    await expect(this.titulo).toBeVisible();
  }

  public async preencherEmail(email: string): Promise<void> {
    await expect(this.campoEmail.or(this.campoEmailCy)).toBeVisible();
    await this.campoEmail.fill(email);
  }

  public async clicarEnviar(): Promise<void> {
    await expect(this.botaoEnviar.or(this.botaoEnviarCy)).toBeVisible();
    await this.botaoEnviar.click();
  }

  public async solicitarRecuperacao(email: string): Promise<void> {
    await this.preencherEmail(email);
    await this.clicarEnviar();
  }

  public async validarToastSucesso(): Promise<void> {
    await expect(this.toast).toBeVisible({ timeout: 15000 });
    await expect(this.toast).toContainText(/instru/i);
  }

  public async clicarVoltar(): Promise<void> {
    await expect(this.botaoVoltar).toBeVisible();
    await this.botaoVoltar.click();
  }
}
