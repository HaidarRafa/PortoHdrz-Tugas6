type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const COOKIE_KEY = 'theme'
const SHARED_DOMAIN = 'hirafa.web.id'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

function isTheme(value: string | null | undefined): value is Theme {
  return value === 'light' || value === 'dark'
}

function bacaCookie(): Theme | null {
  try {
    const prefix = `${COOKIE_KEY}=`
    const item = document.cookie
      .split('; ')
      .find((baris) => baris.startsWith(prefix))

    if (item === undefined) return null

    const nilai = decodeURIComponent(item.slice(prefix.length))
    return isTheme(nilai) ? nilai : null
  } catch {
    return null
  }
}

function bacaLocalStorage(): Theme | null {
  try {
    const nilai = localStorage.getItem(STORAGE_KEY)
    return isTheme(nilai) ? nilai : null
  } catch {
    return null
  }
}

function tulisLocalStorage(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    return
  }
}

function tulisCookie(theme: Theme): void {
  try {
    const host = window.location.hostname
    const domain =
      host === SHARED_DOMAIN || host.endsWith(`.${SHARED_DOMAIN}`)
        ? `; Domain=.${SHARED_DOMAIN}`
        : ''
    const secure = window.location.protocol === 'https:' ? '; Secure' : ''

    document.cookie = `${COOKIE_KEY}=${theme}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax${domain}${secure}`
  } catch {
    return
  }
}

function simpanTema(theme: Theme): void {
  tulisLocalStorage(theme)
  tulisCookie(theme)
}

function bacaTemaTersimpan(): Theme | null {
  return bacaCookie() ?? bacaLocalStorage()
}

function temaSistem(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function temaSaatIni(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function pasangTema(): void {
  const root = document.documentElement
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  const toggles = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')

  const syncControls = (theme: Theme): void => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'
    const label = `Aktifkan tema ${nextTheme === 'dark' ? 'gelap' : 'terang'}`

    toggles.forEach((toggle) => {
      toggle.setAttribute('aria-label', label)
      toggle.setAttribute('title', label)
    })
  }

  const terapkanTema = (theme: Theme): void => {
    root.dataset.theme = theme
    syncControls(theme)
  }

  const temaCookie = bacaCookie()
  const temaLokal = bacaLocalStorage()

  if (temaCookie === null && temaLokal !== null) {
    tulisCookie(temaLokal)
  } else if (temaCookie !== null && temaLokal !== temaCookie) {
    tulisLocalStorage(temaCookie)
  }

  terapkanTema(temaCookie ?? temaLokal ?? temaSistem())

  toggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const nextTheme: Theme = temaSaatIni() === 'dark' ? 'light' : 'dark'
      simpanTema(nextTheme)
      terapkanTema(nextTheme)
    })
  })

  mediaQuery.addEventListener('change', () => {
    if (bacaTemaTersimpan() === null) terapkanTema(temaSistem())
  })

  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return

    if (isTheme(event.newValue)) {
      tulisCookie(event.newValue)
      terapkanTema(event.newValue)
      return
    }

    const nextTheme = bacaCookie() ?? temaSistem()
    terapkanTema(nextTheme)
  })

  const segarkanDariTemaBersama = (): void => {
    if (document.visibilityState === 'hidden') return

    const tersimpan = bacaTemaTersimpan()
    if (tersimpan === null) {
      terapkanTema(temaSistem())
      return
    }

    if (bacaLocalStorage() !== tersimpan) tulisLocalStorage(tersimpan)
    terapkanTema(tersimpan)
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) segarkanDariTemaBersama()
  })

  window.addEventListener('focus', segarkanDariTemaBersama)
}
