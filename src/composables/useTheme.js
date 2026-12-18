import { ref } from 'vue'

const STORAGE_KEY = 'theme'
const media = window.matchMedia('(prefers-color-scheme: dark)')

function stored() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

// index.html sets data-theme before first paint; read it back so state matches.
const theme = ref(document.documentElement.dataset.theme || (media.matches ? 'dark' : 'light'))

function apply(value) {
  theme.value = value
  document.documentElement.dataset.theme = value
}

// Follow the OS setting until the visitor picks a theme explicitly.
media.addEventListener('change', (e) => {
  if (!stored()) apply(e.matches ? 'dark' : 'light')
})

export function useTheme() {
  const toggle = () => {
    const next = theme.value === 'dark' ? 'light' : 'dark'
    apply(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable (private mode) — theme still applies for this visit */
    }
  }
  return { theme, toggle }
}
