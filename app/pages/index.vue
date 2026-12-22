<script setup lang="ts">
import { qrConfigSchema, type QrConfig } from '#shared/utils/qr'

const form = reactive<QrConfig>({
  content: '',
  size: 300,
  foreground: '#000000',
  format: 'png'
})

const errorMessage = ref('')

function generateQr() {
  const result = qrConfigSchema.safeParse({
    ...form,
    size: Number(form.size)
  })

  if (!result.success) {
    errorMessage.value = result.error.issues[0]?.message ?? 'Dados inválidos.'
    return
  }

  errorMessage.value = ''
  console.log('Dados válidos:', result.data)
}
</script>

<template>
  <main class="min-h-screen bg-[#F4F7F5] text-[#18211D]">
    <header class="border-b border-[#DDE5DF] bg-white">
      <div class="mx-auto flex max-w-6xl items-center px-4 py-4 sm:px-6">
        <div class="flex size-9 items-center justify-center rounded-lg bg-[#166A54] text-sm font-bold text-white">
          QR
        </div>

        <h1 class="ml-3 text-lg font-semibold">
          QR Code Studio
        </h1>
      </div>
    </header>

    <div class="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:py-10">
      <section class="rounded-lg border border-[#DDE5DF] bg-white p-5 sm:p-7">
        <div class="mb-6">
          <h2 class="text-xl font-semibold">
            Criar QR Code
          </h2>
          <p class="mt-1 text-sm text-[#68746F]">
            Informe o conteúdo e personalize o código.
          </p>
        </div>

        <div class="space-y-5">
          <div>
            <label for="content" class="mb-2 block text-sm font-medium">
              Conteúdo
            </label>

            <textarea
              id="content"
              v-model="form.content"
              rows="4"
              maxlength="500"
              placeholder="Cole uma URL ou escreva um texto..."
              class="w-full resize-y rounded-lg border border-[#C9D3CD] bg-white px-3 py-3 outline-none transition placeholder:text-[#98A49F] focus:border-[#166A54] focus:ring-2 focus:ring-[#166A54]/20"
            />
          </div>

          <div class="grid gap-5 sm:grid-cols-2">
            <div>
              <label for="size" class="mb-2 block text-sm font-medium">
                Tamanho
              </label>

              <select
                id="size"
                v-model.number="form.size"
                class="h-11 w-full rounded-lg border border-[#C9D3CD] bg-white px-3 outline-none focus:border-[#166A54] focus:ring-2 focus:ring-[#166A54]/20"
              >
                <option :value="150">150 × 150 px</option>
                <option :value="300">300 × 300 px</option>
                <option :value="500">500 × 500 px</option>
              </select>
            </div>

            <div>
              <label for="foreground" class="mb-2 block text-sm font-medium">
                Cor do QR Code
              </label>

              <div class="flex h-11 items-center rounded-lg border border-[#C9D3CD] px-2">
                <input
                  id="foreground"
                  v-model="form.foreground"
                  type="color"
                  class="size-8 cursor-pointer border-0 bg-transparent p-0"
                />

                <span class="ml-2 font-mono text-sm uppercase">
                  {{ form.foreground }}
                </span>
              </div>
            </div>
          </div>

          <fieldset>
            <legend class="mb-2 text-sm font-medium">
              Formato
            </legend>

            <div class="grid grid-cols-3 rounded-lg border border-[#C9D3CD] p-1">
              <label
                v-for="option in ([
                  ['png', 'PNG'],
                  ['jpg', 'JPEG'],
                  ['svg', 'SVG']
                ] as const)"
                :key="option[0]"
                class="cursor-pointer"
              >
                <input
                  v-model="form.format"
                  type="radio"
                  :value="option[0]"
                  class="sr-only"
                />

                <span
                  class="block rounded-md px-2 py-2 text-center text-sm transition"
                  :class="form.format === option[0]
                    ? 'bg-[#18211D] text-white'
                    : 'text-[#68746F] hover:bg-[#F1F4F2]'"
                >
                  {{ option[1] }}
                </span>
              </label>
            </div>
          </fieldset>

          <p
            v-if="errorMessage"
            role="alert"
            aria-live="polite"
            class="rounded-lg border border-[#E8B8B3] bg-[#FFF5F3] px-3 py-2 text-sm text-[#963F35]"
          >
            {{ errorMessage }}
          </p>

          <button
            type="button"
            @click="generateQr"
            class="h-11 w-full rounded-lg bg-[#166A54] px-4 text-sm font-semibold text-white transition hover:bg-[#125442] focus:outline-none focus:ring-2 focus:ring-[#166A54] focus:ring-offset-2"
          >
            Gerar QR Code
          </button>
        </div>
      </section>

      <aside class="rounded-lg border border-[#DDE5DF] bg-white p-5 sm:p-6">
        <h2 class="mb-4 text-base font-semibold">
          Prévia
        </h2>

        <div class="flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#C9D3CD] bg-[#F8FAF9]">
          <img
            v-if="qrUrl"
            :src="qrUrl"
            :alt="`QR Code para ${form.content}`"
            class="size-full object-contain"
          />

          <p v-else class="max-w-40 text-center text-sm text-[#68746F]">
            O QR Code aparecerá aqui.
          </p>
        </div>

        <button
          v-if="qrUrl"
          type="button"
          class="mt-4 h-11 w-full rounded-lg border border-[#C9D3CD] bg-white px-4 text-sm font-semibold text-[#18211D] transition hover:bg-[#F1F4F2]"
        >
          Baixar QR Code
        </button>
      </aside>
    </div>
  </main>
</template>