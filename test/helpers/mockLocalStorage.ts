import { vi } from 'vitest'

/** In-memory localStorage on `globalThis.window` for persist tests (Node has no `window`). */
export function mockWindowLocalStorage() {
  const storage = new Map<string, string>()

  const localStorage = {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => {
      storage.set(key, value)
    },
    removeItem: (key: string) => {
      storage.delete(key)
    },
    clear: () => storage.clear(),
  }

  vi.stubGlobal('window', { localStorage })

  return { storage, localStorage }
}
