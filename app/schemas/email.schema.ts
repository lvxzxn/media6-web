import { z } from 'zod';

export const emailSchema = z.object({
  name: z
    .string()
    .min(2, 'Nome muito curto')
    .trim(),

  contact: z
    .string()
    .min(5, 'Email ou telefone inválido')
    .trim(),

  message: z
    .string()
    .min(5, 'Mensagem muito curta')
    .trim(),

  hcaptcha_token: z
    .string()
    .min(1, 'Falha na validação do captcha'),
});

export type EmailSchema = z.infer<typeof emailSchema>;