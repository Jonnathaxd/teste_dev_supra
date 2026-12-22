import * as z from 'zod'
// eu uso o zod para as validações e padronizações dos dados...
export const qrConfigSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, 'Informe o conteúdo do QR Code.')
    .max(500, 'O conteúdo pode ter no máximo 500 caracteres.'),

  size: z
    .number()
    .int()
    .min(150, 'O tamanho mínimo é 150 px.')
    .max(1000, 'O tamanho máximo é 1000 px.'),
  // eu usei regex com opacidade, embora no front nem precise ...
  foreground: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/,
      'Informe uma cor hexadecimal válida.'),

  format: z.enum(['png', 'svg', 'jpg'])
})

export type QrConfig = z.infer<typeof qrConfigSchema>