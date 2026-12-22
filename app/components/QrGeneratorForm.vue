<script setup lang="ts">
import type { QrConfig } from '#shared/utils/qr'
// propriedades que o componente pai deverá passar para nosso form...
defineProps<{
  form: QrConfig
  isLoading: boolean
  errorMessage: string
}>()

const emit = defineEmits<{
  generate: []
}>()

</script>


<template>
  <section class="h-fit rounded-lg border border-[#DDE5DF] bg-white p-5 sm:p-7">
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

        <textarea id="content" v-model="form.content" rows="4" maxlength="500"
          placeholder="Cole uma URL ou escreva um texto..."
          class="w-full resize-y rounded-lg border border-[#C9D3CD] bg-white px-3 py-3 outline-none transition placeholder:text-[#98A49F] focus:border-[#166A54] focus:ring-2 focus:ring-[#166A54]/20" />
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="size" class="mb-2 block text-sm font-medium">
            Tamanho
          </label>

          <select id="size" v-model.number="form.size"
            class="h-11 w-full rounded-lg border border-[#C9D3CD] bg-white px-3 outline-none focus:border-[#166A54] focus:ring-2 focus:ring-[#166A54]/20">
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
            <input id="foreground" v-model="form.foreground" type="color"
              class="size-8 cursor-pointer border-0 bg-transparent p-0" />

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
          <label v-for="option in ([
            ['png', 'PNG'],
            ['jpg', 'JPEG'],
            ['svg', 'SVG']
          ] as const)" :key="option[0]" class="cursor-pointer">
            <input v-model="form.format" type="radio" :value="option[0]" class="sr-only" />

            <span class="block rounded-md px-2 py-2 text-center text-sm transition" :class="form.format === option[0]
              ? 'bg-[#18211D] text-white'
              : 'text-[#68746F] hover:bg-[#F1F4F2]'">
              {{ option[1] }}
            </span>
          </label>
        </div>
      </fieldset>

      <p v-if="errorMessage" role="alert" aria-live="polite"
        class="rounded-lg border border-[#E8B8B3] bg-[#FFF5F3] px-3 py-2 text-sm text-[#963F35]">
        {{ errorMessage }}
      </p>

      <button type="button" :disabled="isLoading"
        class="h-11 w-full rounded-lg bg-[#166A54] px-4 text-sm font-semibold text-white transition hover:bg-[#125442] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[#166A54] focus:ring-offset-2"
        @click="emit('generate')">
        {{ isLoading ? 'Gerando...' : 'Gerar QR Code' }}
      </button>
    </div>
  </section>
</template>