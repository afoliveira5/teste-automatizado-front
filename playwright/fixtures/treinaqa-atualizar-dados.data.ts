/**
 * Massa treinaQA — Atualizar dados
 * Usa usuário já cadastrado em data/db.json do treinaQA.
 */
export const treinaQaAtualizarDadosData = {
  login: {
    email: 'teste@gmail.com',
    senha: 'Test@mobi2024',
  },
  /** Alterações válidas pelas regras do site */
  dadosNovos: {
    nome: 'Teste Aparecido Silva',
    email: 'teste@gmail.com',
    celular: '5588996442249',
    rua: 'Rua Manduca Nogueira',
    numeroCasa: '18A',
    bairro: 'Novo Horizonte Sul',
    cidade: 'Lavras da Mangabeira',
    estado: 'CE',
  },
} as const;
