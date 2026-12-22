import { generateQrUseCase } from "../use-cases/generate-qr-use-case";

import {
  generateQrWithQrServer,
  type QrProvider
} from '../providers/qr-provider'

// provedor de dado usado resolver o problema do hardcode caso fosse necessário mudar a api
// a inversão de dependencia resolveria o problema de não precisar refatorar tudo...
const qrProvider: QrProvider = {
  generate: generateQrWithQrServer
}

export default defineEventHandler(async (event) => {
  // pego a query...
  const query = getQuery(event)
  // mando para meu caso de uso responsável por lidar com validação e etc...
  const result = await generateQrUseCase(query, qrProvider);


  // tipo de dado que será retornado...
  setHeader(event, 'content-type', result.contentType)
  // não retutilize dados em cache...
  setHeader(event, 'cache-control', 'no-store')


  // caso tudo ok eu retorno...
  return result.bytes
})

