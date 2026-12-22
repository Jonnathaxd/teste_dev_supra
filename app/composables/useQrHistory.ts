import type { QrHistoryItem } from '~/types/qr-history'
import type { QrConfig } from '#shared/utils/qr'

// nosso usestate para lidar com a manipulação dos dados do historico e persistencia...
export function useQrHistory() {
  // props de controle dos estados...
  const items = ref<QrHistoryItem[]>([])
  const storageKey = 'qr-history'

  // func de carregamento baseado no localstorafge já que não implementamos o bd
  function load() {
    const saved = localStorage.getItem(storageKey)

    if (!saved) {
      items.value = []
      return
    }

    try {
      // validação para parse mal formatado..
      const parsed: unknown = JSON.parse(saved)
      items.value = Array.isArray(parsed)
        ? parsed as QrHistoryItem[]
        : []
    } catch {
      items.value = []
      localStorage.removeItem(storageKey)
    }
  }

  // sempre que for gerado um novo qrcode o ideal é salvar no localstorage...
  function add(config: QrConfig) {
    const item: QrHistoryItem = {
      ...config,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    }

    items.value = [
      item,
      ...items.value.filter((value: QrHistoryItem) => value.id !== item.id)
    ].slice(0, 10)

    localStorage.setItem(storageKey, JSON.stringify(items.value))
  }
  // apago só um item do localstorage...
  function remove(id: string) {
    items.value = items.value.filter((item: QrHistoryItem) => item.id !== id)
    localStorage.setItem(storageKey, JSON.stringify(items.value))
  }

  // limpo uma chave caso necessário..
  function clear() {
    items.value = []
    localStorage.removeItem(storageKey)
  }

  // carregamento do estado inicial igualzinho no useEffect react...
  onMounted(load)

  return { items, add, clear, remove }
}