# Imagem base com Bun e o código do projeto.
FROM oven/bun:1 AS base
WORKDIR /app
COPY . .
RUN bun install --frozen-lockfile

# Usado localmente pelo docker-compose.yml.
FROM base AS development
ENV HOST=0.0.0.0
ENV PORT=3000
EXPOSE 3000
CMD ["bun", "run", "dev", "--host", "0.0.0.0"]

# Gera a versão de produção do Nuxt.
FROM base AS build
RUN bun run build

# Imagem final usada por prod.
FROM oven/bun:1 AS production
WORKDIR /app
COPY --from=build /app/.output ./.output
ENV NITRO_HOST=0.0.0.0
ENV NITRO_PORT=3000
EXPOSE 3000
CMD ["bun", ".output/server/index.mjs"]