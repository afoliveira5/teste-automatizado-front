import { expect, type Locator, type Page } from '@playwright/test';

/**
 * PAGE treinaQA — Login (estilo JR)
 * 1) ELEMENTOS no topo (id / cssSelector / xpath)
 * 2) FUNÇÕES embaixo
 *
 * Step só chama as funções. Fixture guarda só dado.
 */
export class TreinaQaLoginPage {
  // =========================================================
  // ELEMENTOS DA TELA
  // =========================================================

  // --- id ---
  private readonly paginaLogin: Locator; // #view-login
  private readonly campoEmail: Locator; // #loginEmail
  private readonly campoSenha: Locator; // #loginSenha
  private readonly botaoEntrar: Locator; // #botaoEntrar
  private readonly linkCadastro: Locator; // #linkCadastro
  private readonly linkEsqueciSenha: Locator; // #linkEsqueciSenha
  private readonly toastLogin: Locator; // #toastLogin
  private readonly olhoSenha: Locator; // #olhoLoginSenha

  // --- cssSelector (data-cy) ---
  private readonly paginaLoginCy: Locator; // [data-cy="paginaLogin"]
  private readonly campoEmailCy: Locator; // [data-cy="campoEmail"]
  private readonly campoSenhaCy: Locator; // [data-cy="campoSenha"]
  private readonly botaoEntrarCy: Locator; // [data-cy="botaoEntrar"]

  // --- xpath ---
  private readonly botaoEntrarXpath: Locator;

  public constructor(private readonly page: Page) {
    // id
    this.paginaLogin = this.page.locator('#view-login');
    this.campoEmail = this.page.locator('#loginEmail');
    this.campoSenha = this.page.locator('#loginSenha');
    this.botaoEntrar = this.page.locator('#botaoEntrar');
    this.linkCadastro = this.page.locator('#linkCadastro');
    this.linkEsqueciSenha = this.page.locator('#linkEsqueciSenha');
    this.toastLogin = this.page.locator('#toastLogin');
    this.olhoSenha = this.page.locator('#olhoLoginSenha');

    // cssSelector
    this.paginaLoginCy = this.page.locator('[data-cy="paginaLogin"]');
    this.campoEmailCy = this.page.locator('[data-cy="campoEmail"]');
    this.campoSenhaCy = this.page.locator('[data-cy="campoSenha"]');
    this.botaoEntrarCy = this.page.locator('[data-cy="botaoEntrar"]');

    // xpath
    this.botaoEntrarXpath = this.page.locator("xpath=//button[@id='botaoEntrar']");
  }

  // =========================================================
  // FUNÇÕES
  // =========================================================

  public async abrir(): Promise<void> {
    await this.page.goto('/');
    await expect(this.paginaLogin.or(this.paginaLoginCy)).toBeVisible({ timeout: 30000 });
  }

  public async preencherEmail(email: string): Promise<void> {
    await expect(this.campoEmail).toBeVisible();
    await this.campoEmail.fill(email);
  }

  public async preencherSenha(senha: string): Promise<void> {
    await expect(this.campoSenha).toBeVisible();
    await this.campoSenha.fill(senha);
  }

  public async clicarEntrar(): Promise<void> {
    await expect(this.botaoEntrar.or(this.botaoEntrarCy)).toBeVisible();
    await this.botaoEntrar.click();
  }

  public async fazerLogin(email: string, senha: string): Promise<void> {
    await this.preencherEmail(email);
    await this.preencherSenha(senha);
    await this.clicarEntrar();
  }

  public async clicarEsqueciSenha(): Promise<void> {
    await expect(this.linkEsqueciSenha).toBeVisible();
    await this.linkEsqueciSenha.click();
  }

  public async clicarCriarConta(): Promise<void> {
    await expect(this.linkCadastro).toBeVisible();
    await this.linkCadastro.click();
  }

  public async validarToastVisivel(textoParcial?: string): Promise<void> {
    await expect(this.toastLogin).toBeVisible({ timeout: 15000 });
    if (textoParcial) {
      await expect(this.toastLogin).toContainText(textoParcial);
    }
  }

  public async validarHomeAposLogin(): Promise<void> {
    await expect(this.page.locator('[data-cy="paginaDados"]')).toBeVisible({ timeout: 30000 });
  }
}
