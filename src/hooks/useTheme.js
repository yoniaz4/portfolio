import { useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

// index.html already picked the right theme before React started,
// so we just read it from the page.
function getInitialTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)

    try {
      localStorage.setItem(STORAGE_KEY, nextTheme)
    } catch {
      // Some private browsing modes block storage. The toggle still works,
      // it just won't be remembered.
    }
  }

  return { theme, toggleTheme }
}