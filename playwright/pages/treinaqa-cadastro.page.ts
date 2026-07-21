import { expect, type Locator, type Page } from '@playwright/test';

export type CampoCadastro =
  | 'nome'
  | 'emailCadastro'
  | 'telefoneCadastro'
  | 'cpfCadastro'
  | 'ruaCadastro'
  | 'numeroCasaCadastro'
  | 'bairroCadastro'
  | 'cidadeCadastro'
  | 'estadoCadastro'
  | 'senha';

export type DadosCadastroTreinaQa = {
  nome: string;
  email: string;
  celular: string;
  cpf: string;
  rua: string;
  numeroCasa: string;
  bairro: string;
  cidade: string;
  estado: string;
  senha: string;
};

/**
 * PAGE treinaQA — Cadastro de usuário (estilo JR)
 * 1) ELEMENTOS no topo (id / cssSelector / xpath)
 * 2) FUNÇÕES embaixo
 */
export class TreinaQaCadastroPage {
  // =========================================================
  // ELEMENTOS DA TELA
  // =========================================================

  // --- id ---
  private readonly paginaCadastro: Locator; // #view-cadastro
  private readonly botaoVoltar: Locator; // #voltarCadastro
  private readonly form: Locator; // #formCadastro
  private readonly campoNome: Locator; // #nome
  private readonly campoEmail: Locator; // #emailCadastro
  private readonly campoCelular: Locator; // #telefoneCadastro
  private readonly campoCpf: Locator; // #cpfCadastro
  private readonly campoRua: Locator; // #ruaCadastro
  private readonly campoNumeroCasa: Locator; // #numeroCasaCadastro
  private readonly campoBairro: Locator; // #bairroCadastro
  private readonly campoCidade: Locator; // #cidadeCadastro
  private readonly campoEstado: Locator; // #estadoCadastro
  private readonly campoSenha: Locator; // #senha
  private readonly botaoCadastrar: Locator; // #botaoCadastrar
  private readonly toastCadastro: Locator; // #toastCadastro
  private readonly modalSucesso: Locator; // #modalCadastroSucesso
  private readonly botaoOkModal: Locator; // #botaoOkCadastro

  private readonly erroNome: Locator; // #erro-nome
  private readonly erroEmail: Locator; // #erro-emailCadastro
  private readonly erroCelular: Locator; // #erro-telefoneCadastro
  private readonly erroCpf: Locator; // #erro-cpfCadastro
  private readonly erroRua: Locator; // #erro-ruaCadastro
  private readonly erroNumeroCasa: Locator; // #erro-numeroCasaCadastro
  private readonly erroBairro: Locator; // #erro-bairroCadastro
  private readonly erroCidade: Locator; // #erro-cidadeCadastro
  private readonly erroEstado: Locator; // #erro-estadoCadastro
  private readonly erroSenha: Locator; // #erro-senha

  // --- cssSelector ---
  private readonly paginaCadastroCy: Locator; // [data-cy="paginaCadastro"]
  private readonly botaoCadastrarCy: Locator; // [data-cy="botaoCadastrar"]
  private readonly linkCriarConta: Locator; // #linkCadastro / [data-cy="linkCadastro"]

  // --- xpath ---
  private readonly botaoCadastrarXpath: Locator;

  public constructor(private readonly page: Page) {
    this.paginaCadastro = this.page.locator('#view-cadastro');
    this.botaoVoltar = this.page.locator('#voltarCadastro');
    this.form = this.page.locator('#formCadastro');
    this.campoNome = this.page.locator('#nome');
    this.campoEmail = this.page.locator('#emailCadastro');
    this.campoCelular = this.page.locator('#telefoneCadastro');
    this.campoCpf = this.page.locator('#cpfCadastro');
    this.campoRua = this.page.locator('#ruaCadastro');
    this.campoNumeroCasa = this.page.locator('#numeroCasaCadastro');
    this.campoBairro = this.page.locator('#bairroCadastro');
    this.campoCidade = this.page.locator('#cidadeCadastro');
    this.campoEstado = this.page.locator('#estadoCadastro');
    this.campoSenha = this.page.locator('#senha');
    this.botaoCadastrar = this.page.locator('#botaoCadastrar');
    this.toastCadastro = this.page.locator('#toastCadastro');
    this.modalSucesso = this.page.locator('#modalCadastroSucesso');
    this.botaoOkModal = this.page.locator('#botaoOkCadastro');

    this.erroNome = this.page.locator('#erro-nome');
    this.erroEmail = this.page.locator('#erro-emailCadastro');
    this.erroCelular = this.page.locator('#erro-telefoneCadastro');
    this.erroCpf = this.page.locator('#erro-cpfCadastro');
    this.erroRua = this.page.locator('#erro-ruaCadastro');
    this.erroNumeroCasa = this.page.locator('#erro-numeroCasaCadastro');
    this.erroBairro = this.page.locator('#erro-bairroCadastro');
    this.erroCidade = this.page.locator('#erro-cidadeCadastro');
    this.erroEstado = this.page.locator('#erro-estadoCadastro');
    this.erroSenha = this.page.locator('#erro-senha');

    this.paginaCadastroCy = this.page.locator('[data-cy="paginaCadastro"]');
    this.botaoCadastrarCy = this.page.locator('[data-cy="botaoCadastrar"]');
    this.linkCriarConta = this.page.locator('#linkCadastro');

    this.botaoCadastrarXpath = this.page.locator("xpath=//button[@id='botaoCadastrar']");
  }

  // =========================================================
  // FUNÇÕES
  // =========================================================

  public async abrirPeloLogin(): Promise<void> {
    await this.page.goto('/');
    await expect(this.linkCriarConta).toBeVisible({ timeout: 30000 });
    await this.linkCriarConta.click();
    await this.validarTelaVisivel();
  }

  public async validarTelaVisivel(): Promise<void> {
    await expect(this.paginaCadastro.or(this.paginaCadastroCy)).toBeVisible({ timeout: 20000 });
    await expect(this.form).toBeVisible();
  }

  private locatorCampo(campo: CampoCadastro): Locator {
    const mapa: Record<CampoCadastro, Locator> = {
      nome: this.campoNome,
      emailCadastro: this.campoEmail,
      telefoneCadastro: this.campoCelular,
      cpfCadastro: this.campoCpf,
      ruaCadastro: this.campoRua,
      numeroCasaCadastro: this.campoNumeroCasa,
      bairroCadastro: this.campoBairro,
      cidadeCadastro: this.campoCidade,
      estadoCadastro: this.campoEstado,
      senha: this.campoSenha,
    };
    return mapa[campo];
  }

  private locatorErro(campo: CampoCadastro): Locator {
    const mapa: Record<CampoCadastro, Locator> = {
      nome: this.erroNome,
      emailCadastro: this.erroEmail,
      telefoneCadastro: this.erroCelular,
      cpfCadastro: this.erroCpf,
      ruaCadastro: this.erroRua,
      numeroCasaCadastro: this.erroNumeroCasa,
      bairroCadastro: this.erroBairro,
      cidadeCadastro: this.erroCidade,
      estadoCadastro: this.erroEstado,
      senha: this.erroSenha,
    };
    return mapa[campo];
  }

  public async preencherNome(nome: string): Promise<void> {
    await this.campoNome.fill(nome);
  }

  public async preencherEmail(email: string): Promise<void> {
    await this.campoEmail.fill(email);
  }

  public async preencherCelular(celular: string): Promise<void> {
    await this.campoCelular.fill('');
    const digitos = celular.replace(/\D/g, '');
    if (digitos) {
      await this.campoCelular.pressSequentially(digitos, { delay: 15 });
    }
  }

  public async preencherCpf(cpf: string): Promise<void> {
    await this.campoCpf.fill('');
    const digitos = cpf.replace(/\D/g, '');
    if (digitos) {
      await this.campoCpf.pressSequentially(digitos, { delay: 15 });
    }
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

  public async preencherSenha(senha: string): Promise<void> {
    await this.campoSenha.fill(senha);
  }

  public async preencherFormularioCompleto(dados: DadosCadastroTreinaQa): Promise<void> {
    await this.preencherNome(dados.nome);
    await this.preencherEmail(dados.email);
    await this.preencherCelular(dados.celular);
    await this.preencherCpf(dados.cpf);
    await this.preencherRua(dados.rua);
    await this.preencherNumeroCasa(dados.numeroCasa);
    await this.preencherBairro(dados.bairro);
    await this.preencherCidade(dados.cidade);
    await this.selecionarEstado(dados.estado);
    await this.preencherSenha(dados.senha);
  }

  /**
   * Aplica valor inválido no campo e dispara blur (validação ao vivo).
   * Use valor '' para obrigatório vazio. Use modo 'forcar' para burlar máscara.
   */
  public async aplicarValorNoCampo(
    campo: CampoCadastro,
    valor: string,
    modo: 'normal' | 'forcar' = 'normal',
  ): Promise<void> {
    const locator = this.locatorCampo(campo);

    if (campo === 'estadoCadastro') {
      await locator.selectOption(valor);
      return;
    }

    if (modo === 'forcar') {
      // Só blur/change — sem 'input', para não reaplicar máscara (ex.: celular zerado).
      await locator.evaluate((el, v) => {
        const input = el as HTMLInputElement | HTMLSelectElement;
        input.value = v;
        input.dispatchEvent(new Event('blur', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }, valor);
      return;
    }

    if (campo === 'telefoneCadastro') {
      await this.preencherCelular(valor);
      await this.campoCelular.blur();
      return;
    }

    if (campo === 'cpfCadastro') {
      await this.preencherCpf(valor);
      await this.campoCpf.blur();
      return;
    }

    await locator.fill(valor);
    await locator.blur();
  }

  public async validarMensagemErroCampo(
    campo: CampoCadastro,
    mensagem: string | RegExp,
  ): Promise<void> {
    const erro = this.locatorErro(campo);
    await expect(erro).toBeVisible({ timeout: 10000 });
    await expect(erro).toContainText(mensagem);
  }

  public async validarBotaoCadastrarDesabilitado(): Promise<void> {
    await expect(this.botaoCadastrar.or(this.botaoCadastrarCy)).toBeDisabled();
  }

  public async validarBotaoCadastrarHabilitado(): Promise<void> {
    await expect(this.botaoCadastrar.or(this.botaoCadastrarCy)).toBeEnabled({ timeout: 10000 });
  }

  public async clicarCadastrar(): Promise<void> {
    await this.botaoCadastrar.click();
  }

  public async validarToast(textoParcial: string | RegExp): Promise<void> {
    await expect(this.toastCadastro).toBeVisible({ timeout: 15000 });
    await expect(this.toastCadastro).toContainText(textoParcial);
  }

  public async validarModalSucesso(): Promise<void> {
    await expect(this.modalSucesso).toBeVisible({ timeout: 15000 });
  }

  public async clicarVoltar(): Promise<void> {
    await this.botaoVoltar.click();
  }
}
