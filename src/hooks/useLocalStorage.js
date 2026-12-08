import { useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'

/** useState that survives refreshes and stays in sync between browser tabs. */
export function useLocalStorage(key, initialValue, isValid = () => true) {
  const [value, setValue] = useState(() => {
    const stored = readStorage(key, initialValue)
    return isValid(stored) ? stored : initialValue
  })

  useEffect(() => {
    writeStorage(key, value)
  }, [key, value])

  useEffect(() => {
    const sync = (event) => {
      if (event.key !== key) return
      const next = readStorage(key, initialValue)
      if (isValid(next)) setValue(next)
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
    // initialValue and isValid are constants for a given key
  }, [key])

  return [value, setValue]
}
