# QR Code Studio

Aplicação web para gerar e baixar QR Codes personalizados a partir de texto ou URLs. Desenvolvida para o desafio técnico da Supranet com Nuxt 4, TypeScript, Bun e Docker.

## Funcionalidades

- Gerar QR Codes a partir de texto ou URL.
- Configurar o tamanho, a cor do QR Code e o formato da imagem.
- Visualizar e baixar o QR Code gerado.
- Manter até 10 configurações recentes no histórico do navegador.
- Carregar uma configuração do histórico para o formulário.
- Baixar ou remover itens do histórico.
- Persistir o histórico entre sessões usando `localStorage`.

## Requisitos

- Docker
- Conexão com a internet para acessar a API de geração de QR Codes

Não é necessário instalar Bun ou Node.js na máquina para executar a versão de produção.

## Executar em produção com Docker

Na raiz do projeto, construa a imagem:

```bash
docker build -t qr-code-studio .
```

Inicie o container:

```bash
docker run --rm -p 3000:3000 qr-code-studio
```

Acesse [http://localhost:3000](http://localhost:3000).

O servidor permanece ligado ao terminal. Pressione `Ctrl+C` para pará-lo. A opção `--rm` remove o container quando ele for encerrado.

## Desenvolvimento com Docker Compose

Para iniciar o ambiente de desenvolvimento com hot reload:

```bash
docker compose up --build
```

A aplicação ficará disponível em [http://localhost:3000](http://localhost:3000).

Para parar o ambiente:

```bash
docker compose down
```

## Configuração

A aplicação usa a porta `3000`.

| Variável | Valor padrão | Descrição |
|---|---:|---|
| `HOST` | `0.0.0.0` | Endereço de rede usado pelo servidor no container |
| `PORT` | `3000` | Porta HTTP da aplicação |

Não são necessárias credenciais nem arquivos `.env`.

## Arquitetura

- `app/pages/index.vue`: página principal; coordena o formulário, a geração e a exibição do QR Code.
- `app/components/`: componentes do formulário, preview e histórico.
- `app/composables/useQrHistory.ts`: leitura, inclusão e remoção de itens do histórico em `localStorage`.
- `app/types/qr-history.ts`: tipo dos itens do histórico.
- `shared/utils/qr.ts`: schema Zod e tipo compartilhado das configurações.
- `server/api/qr.get.ts`: endpoint HTTP usado para gerar a imagem.
- `server/use-cases/generate-qr-use-case.ts`: valida os parâmetros e coordena a geração.
- `server/providers/qr-provider.ts`: integração com o serviço externo de QR Codes.

## Integração com a API

O backend utiliza o endpoint de criação de QR Codes do QR Server, serviço do ecossistema goQR.me:

`https://api.qrserver.com/v1/create-qr-code/`

O frontend envia o conteúdo, tamanho, cor e formato ao endpoint interno `GET /api/qr`. O servidor valida os parâmetros com Zod, consulta a API externa e devolve a imagem gerada.

## Histórico e armazenamento

O histórico guarda até 10 configurações no `localStorage` do navegador. Os dados permanecem disponíveis após recarregar ou reabrir a aplicação no mesmo navegador.

As imagens não são armazenadas no `localStorage`; as miniaturas e os downloads são gerados novamente usando as configurações salvas.

## Rotas

- `GET /api/qr`: gera e retorna a imagem do QR Code a partir dos parâmetros fornecidos.

## Demonstração

A aplicação está disponível em produção no Render:

[https://qr-code-studio-9yrw.onrender.com/](https://qr-code-studio-9yrw.onrender.com/)