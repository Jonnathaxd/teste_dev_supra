import { qrConfigSchema } from '../../shared/utils/qr';
import type { QrProvider } from '../providers/qr-provider';


export async function generateQrUseCase(query: Record<string, unknown>, provider: QrProvider
) {
    // foi necessario por conta do tipo de dado retornado...
    // alguns clients de requisição mandam com % ao invés de # então pra evitar fiz isso..
    // para transformar no formato esperado...
    const rawForeground =
        typeof query.foreground === 'string'
            ? decodeURIComponent(query.foreground)
            : undefined

    // faço a validação dos dados que foram enviados na query...
    const result = qrConfigSchema.safeParse({
        content: query.content,
        size: Number(query.size),
        foreground: rawForeground,
        format: query.format
    })

    // se não tiverem válidos eu retorno um erro..
    if (!result.success) {
        throw createError({
            statusCode: 400,
            statusMessage: result.error.issues[0]?.message ?? 'Dados inválidos.'
        })
    }
    // passo para meu provedor por inversão de dpeendencia...
    return await provider.generate(result.data)
}