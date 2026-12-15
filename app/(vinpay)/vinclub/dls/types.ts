export type Navigate = (screen: string, params?: Record<string, string>) => void

export type ScreenProps = {
  screen: string
  item: string
  go: Navigate
}
