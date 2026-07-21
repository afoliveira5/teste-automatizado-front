import type { CampoCadastro, DadosCadastroTreinaQa } from '../pages/treinaqa-cadastro.page.js';

/**
 * Massa treinaQA — Cadastro
 * Base válida + cenários de erro / regra de negócio.
 */
export const treinaQaCadastroData = {
  /** Formulário válido (e-mail único por execução) */
  dadosValidos: (): DadosCadastroTreinaQa => {
    const sufixo = Date.now().toString().slice(-8);
    return {
      nome: 'Maria Aparecida Silva',
      email: `qa.cadastro.${sufixo}@gmail.com`,
      celular: '5588996442249',
      cpf: `529${sufixo.slice(0, 8)}`.slice(0, 11).padEnd(11, '1'),
      rua: 'Rua Manduca Nogueira',
      numeroCasa: '18A',
      bairro: 'Novo Horizonte Sul',
      cidade: 'Lavras da Mangabeira',
      estado: 'CE',
      senha: 'Test@mobi2024',
    };
  },

  /** E-mail já existente em db.json */
  emailJaCadastrado: 'teste@gmail.com',

  /**
   * Cenários de erro por campo (regras implementadas no treinaQA).
   * `modo: 'forcar'` = seta valor via DOM (máscara/bloqueio de teclado).
   */
  cenariosErro: [
    // ----- Nome -----
    {
      id: 'nome-vazio',
      campo: 'nome' as CampoCadastro,
      valor: '',
      mensagem: 'Nome é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'nome-um-so',
      campo: 'nome' as CampoCadastro,
      valor: 'Maria',
      mensagem: 'Nome: informe dois nomes ou mais.',
    },
    {
      id: 'nome-so-especiais',
      campo: 'nome' as CampoCadastro,
      valor: '@@@ ###',
      mensagem: 'Nome: não aceite enviar só com caracteres especiais.',
    },
    {
      id: 'nome-uma-letra',
      campo: 'nome' as CampoCadastro,
      valor: 'A B',
      mensagem: 'Nome: não aceite apenas uma letra.',
    },

    // ----- E-mail -----
    {
      id: 'email-vazio',
      campo: 'emailCadastro' as CampoCadastro,
      valor: '',
      mensagem: 'E-mail é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'email-dominio-invalido',
      campo: 'emailCadastro' as CampoCadastro,
      valor: 'pessoa@empresa.com',
      mensagem:
        'formato de email errado: formato correto é seu nome @gmail, @yahoo, @hotmail ou @outlook.',
    },

    // ----- Celular -----
    {
      id: 'celular-vazio',
      campo: 'telefoneCadastro' as CampoCadastro,
      valor: '',
      mensagem: 'Celular é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'celular-incompleto',
      campo: 'telefoneCadastro' as CampoCadastro,
      valor: '88996442',
      mensagem: 'Celular incompleto.',
    },
    {
      id: 'celular-zerado',
      campo: 'telefoneCadastro' as CampoCadastro,
      valor: '0000000000000',
      mensagem: 'Celular: não pode valor zerado.',
      modo: 'forcar' as const,
    },

    // ----- CPF -----
    {
      id: 'cpf-vazio',
      campo: 'cpfCadastro' as CampoCadastro,
      valor: '',
      mensagem: 'CPF é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'cpf-incompleto',
      campo: 'cpfCadastro' as CampoCadastro,
      valor: '123456789',
      mensagem: 'CPF incompleto.',
    },
    {
      id: 'cpf-zerado',
      campo: 'cpfCadastro' as CampoCadastro,
      valor: '00000000000',
      mensagem: 'CPF: não pode valor zerado.',
    },

    // ----- Rua -----
    {
      id: 'rua-vazia',
      campo: 'ruaCadastro' as CampoCadastro,
      valor: '',
      mensagem: 'Nome da rua é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'rua-so-numero',
      campo: 'ruaCadastro' as CampoCadastro,
      valor: '12345',
      mensagem: 'Nome da rua: não aceite só número.',
    },
    {
      id: 'rua-um-nome',
      campo: 'ruaCadastro' as CampoCadastro,
      valor: 'Manduca',
      mensagem: 'Nome da rua: informe o nome completo (dois nomes ou mais).',
    },
    {
      id: 'rua-muito-curto',
      campo: 'ruaCadastro' as CampoCadastro,
      valor: 'abc',
      mensagem: 'Nome da rua: texto muito curto.',
    },
    {
      id: 'rua-so-especiais',
      campo: 'ruaCadastro' as CampoCadastro,
      valor: '@@@ ###',
      mensagem: 'Nome da rua: não aceite só caracteres especiais.',
    },
    {
      id: 'rua-uma-letra',
      campo: 'ruaCadastro' as CampoCadastro,
      valor: 'Rua A',
      mensagem: 'Nome da rua: não aceite só uma letra.',
    },

    // ----- Número da casa -----
    {
      id: 'numero-vazio',
      campo: 'numeroCasaCadastro' as CampoCadastro,
      valor: '',
      mensagem: 'Número da casa é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'numero-so-letras',
      campo: 'numeroCasaCadastro' as CampoCadastro,
      valor: 'ABC',
      mensagem: 'Número da casa: não aceite só letras.',
      modo: 'forcar' as const,
    },

    // ----- Bairro -----
    {
      id: 'bairro-vazio',
      campo: 'bairroCadastro' as CampoCadastro,
      valor: '',
      mensagem: 'Bairro é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'bairro-so-numero',
      campo: 'bairroCadastro' as CampoCadastro,
      valor: '999',
      mensagem: 'Bairro: não aceite só número.',
    },
    {
      id: 'bairro-um-nome',
      campo: 'bairroCadastro' as CampoCadastro,
      valor: 'Centro',
      mensagem: 'Bairro: informe o nome completo (dois nomes ou mais).',
    },

    // ----- Cidade -----
    {
      id: 'cidade-vazia',
      campo: 'cidadeCadastro' as CampoCadastro,
      valor: '',
      mensagem: 'Cidade é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'cidade-so-numero',
      campo: 'cidadeCadastro' as CampoCadastro,
      valor: '1234',
      mensagem: 'Cidade: não aceite só número.',
    },
    {
      id: 'cidade-um-nome',
      campo: 'cidadeCadastro' as CampoCadastro,
      valor: 'Lavras',
      mensagem: 'Cidade: informe o nome completo (dois nomes ou mais).',
    },

    // ----- Estado -----
    {
      id: 'estado-vazio',
      campo: 'estadoCadastro' as CampoCadastro,
      valor: '',
      mensagem: 'Estado é obrigatório. Selecione um estado.',
    },

    // ----- Senha -----
    {
      id: 'senha-vazia',
      campo: 'senha' as CampoCadastro,
      valor: '',
      mensagem: 'Senha é obrigatória. Não pode ser vazia.',
    },
    {
      id: 'senha-um-caractere',
      campo: 'senha' as CampoCadastro,
      valor: 'A',
      mensagem: 'Senha: não aceite apenas 1 letra ou caractere.',
    },
    {
      id: 'senha-fora-padrao',
      campo: 'senha' as CampoCadastro,
      valor: '123456',
      mensagem: 'Senha fora do padrão permitido.',
    },
    {
      id: 'senha-sem-especial',
      campo: 'senha' as CampoCadastro,
      valor: 'Testmobi2024',
      mensagem: 'Senha fora do padrão permitido.',
    },
  ],
} as const;
