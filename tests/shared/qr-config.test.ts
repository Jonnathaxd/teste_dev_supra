import { describe, expect, it } from 'vitest';
import { qrConfigSchema } from '../../shared/utils/qr'

// grupo de teste...
describe('qrConfigSchema', () => {
  // teste inicial para saber se passaria por um dado bobo
  it('aceita uma configuração válida', () => {
    const result = qrConfigSchema.safeParse({
      content: 'Teste',
      size: 300,
      foreground: '#230000',
      format: 'png'
    })

    expect(result.success).toBe(true)
  })
  // teste unitário para validar de fato um dado que não deveria passar...
  it('rejeita conteúdo vazio', () => {
    const result = qrConfigSchema.safeParse({
      content: '',
      size: 300,
      foreground: '#230000',
      format: 'png'
    })

    expect(result.success).toBe(false)
  })
})