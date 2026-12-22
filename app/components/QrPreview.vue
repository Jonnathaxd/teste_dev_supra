<script setup lang="ts">
// props necessárias para meu componente funcionar...
defineProps<{
  qrUrl: string
  content: string
  format: 'png' | 'jpg' | 'svg'
  isLoading: boolean
}>()
</script>

<template>
  <aside class="rounded-lg border border-[#DDE5DF] bg-white p-5 sm:p-6">
    <h2 class="mb-4 text-base font-semibold">
      Prévia
    </h2>

    <div
      class="flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#C9D3CD] bg-[#F8FAF9]"
    >
      <p
        v-if="isLoading"
        class="text-sm text-[#68746F]"
        role="status"
      >
        Gerando QR Code...
      </p>

      <img
        v-else-if="qrUrl"
        :src="qrUrl"
        :alt="`QR Code para ${content}`"
        class="size-full object-contain"
      />

      <p
        v-else
        class="max-w-40 text-center text-sm text-[#68746F]"
      >
        O QR Code aparecerá aqui.
      </p>
    </div>

    <a
      v-if="qrUrl"
      :href="qrUrl"
      :download="`qr-code.${format}`"
      class="mt-4 flex h-11 items-center justify-center rounded-lg border border-[#C9D3CD] bg-white px-4 text-sm font-semibold text-[#18211D] transition hover:bg-[#F1F4F2]"
    >
      Baixar QR Code
    </a>
  </aside>
</template>