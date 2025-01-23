import { useCallback } from 'react'

export const useClipboard = () => {
  const copyToClipboard = useCallback(async (text: string, cb: () => void) => {
    await navigator.clipboard.writeText(text)
    cb()
  }, [])

  const pasteFromClipboard = useCallback(
    async (cb?: (text: string) => void) => {
      const text = await navigator.clipboard.readText()

      if (cb) {
        cb(text)
      }

      return text
    },
    []
  )

  return { copyToClipboard, pasteFromClipboard }
}
