
// tipo que será usado no historico de qrcodes...
export type QrHistoryItem = {
  id: string
  createdAt: string
  content: string
  size: number
  foreground: string
  format: 'png' | 'jpg' | 'svg'
}