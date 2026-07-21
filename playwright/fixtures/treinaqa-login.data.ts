/**
 * Massa treinaQA — Login
 * Fixture referencia o cenário; steps chamam as pages.
 */
export const treinaQaLoginData = {
  usuarioValido: {
    email: 'teste@gmail.com',
    senha: 'Test@mobi2024',
  },
  usuarioInvalido: {
    email: 'naoexiste@gmail.com',
    senha: 'Errada@xx1234',
  },
} as const;
