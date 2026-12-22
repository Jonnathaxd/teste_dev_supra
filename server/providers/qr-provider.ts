import type { QrConfig } from '#shared/utils/qr'

// tipo de dado que será retornado...
export interface QrProvider {
  generate(config: QrConfig): Promise<{
    bytes: Uint8Array
    contentType: string
  }>
}

export async function generateQrWithQrServer(
  config: QrConfig
): Promise<{
  bytes: Uint8Array
  contentType: string
}> {
    // crio meu template que será enviado na requisição...
  const parameters = new URLSearchParams({
    data: config.content,
    size: `${config.size}x${config.size}`,
    format: config.format,
    color: config.foreground.replace('#', '')
  })

  const response = await fetch(
    `https://api.qrserver.com/v1/create-qr-code/?${parameters}`
  )
  // se a requisição foi mal sucedida eu já disparao um erro...
  if (!response.ok) {
    throw createError({
      // o serivodr recebeu um dado válido mas falhou ao tentar buscar o dado da api externa..
      statusCode: 502,
      statusMessage: 'Não foi possível gerar o QR Code.'
    })
  }
  // caso passe eu retorno meu dado...
  return {
    bytes: new Uint8Array(await response.arrayBuffer()),
    contentType:
      response.headers.get('content-type') ?? 'image/png'
  }
}