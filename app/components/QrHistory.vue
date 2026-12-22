<script setup lang="ts">
import type { QrHistoryItem } from '~/types/qr-history'

defineProps<{
  items: QrHistoryItem[]
}>()

const statusMessage = ref('')

function requestConfig(item: QrHistoryItem) {
  emit('loadConfig', item)
  statusMessage.value = 'Configurações carregadas. Clique em Gerar QR Code para atualizar a prévia.'
}

const emit = defineEmits<{
  loadConfig: [item: QrHistoryItem]
  remove: [id: string]
  clear: []
}>()

function getPreviewUrl(item: QrHistoryItem, size: number) {

  const params = new URLSearchParams({
    content: item.content,
    size: String(size),
    foreground: item.foreground,
    format: item.format
  })

  return `/api/qr?${params.toString()}`
}
</script>

<template>
  <section class="rounded-lg border border-[#DDE5DF] bg-white p-5">
    <div class="mb-4 flex items-center justify-between">
      <h2 class="text-base font-semibold text-[#18211D]">
        Histórico recente
      </h2>

      <button v-if="items.length" type="button" class="text-xs text-[#68746F] transition hover:text-[#963F35]"
        @click="emit('clear')">
        Limpar tudo
      </button>
    </div>

    <p v-if="statusMessage" role="status" aria-live="polite" class="mb-3 text-xs text-[#166A54]">
      {{ statusMessage }}
    </p>

    <p v-if="!items.length" class="py-6 text-center text-sm text-[#68746F]">
      Nenhum QR Code gerado.
    </p>

    <ul v-else class="space-y-2">
      <li v-for="item in items" :key="item.id"
        class="grid grid-cols-[52px_minmax(0,1fr)_auto_36px_36px] items-center gap-2 rounded-lg border border-[#DDE5DF] p-2">
        <img :src="getPreviewUrl(item, 150)" :alt="`Miniatura do QR Code para ${item.content}`"
          class="size-[52px] rounded border border-[#DDE5DF] bg-white object-contain" />

        <div class="min-w-0">
          <p class="truncate text-sm font-medium text-[#18211D]">
            {{ item.content }}
          </p>
          <p class="mt-1 text-xs text-[#68746F]">
            {{ item.size }}px · {{ item.format.toUpperCase() }}
          </p>
        </div>

        <button type="button"
          class="h-9 rounded-md border border-[#DDE5DF] px-2 text-xs font-medium text-[#18211D] transition hover:bg-[#F1F4F2]"
          :aria-label="`Usar configuração de ${item.content}`" @click="requestConfig(item)">
          Usar
        </button>

        <a :href="getPreviewUrl(item, item.size)" :download="`qr-code.${item.format}`"
          :aria-label="`Baixar QR Code de ${item.content}`"
          class="flex size-9 items-center justify-center rounded-md border border-[#DDE5DF] text-[#18211D] transition hover:bg-[#F1F4F2]">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4">
            <path d="M12 3v12" />
            <path d="m7 10 5 5 5-5" />
            <path d="M5 21h14" />
          </svg>
        </a>

        <button type="button" :aria-label="`Remover QR Code de ${item.content}`"
          class="flex size-9 items-center justify-center rounded-md border border-[#E8B8B3] text-[#963F35] transition hover:bg-[#FFF5F3]"
          @click="emit('remove', item.id)">
          X
        </button>
      </li>
    </ul>
  </section>
</template>