import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { seedDoubts, seedErrors, seedSites } from '../data/mock'

const CrawlerContext = createContext(null)

const SITES_KEY = 'precifica.sites'
const DOUBTS_KEY = 'precifica.doubts'
const ERRORS_KEY = 'precifica.errors'

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function parseSite(raw) {
  const value = raw.trim()
  if (!value) return null
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`
  try {
    const parsed = new URL(withProtocol)
    if (!parsed.hostname.includes('.')) return null
    const domain = parsed.hostname.replace(/^www\./, '')
    return { url: `${parsed.protocol}//${domain}`, domain }
  } catch {
    return null
  }
}

export function CrawlerProvider({ children }) {
  const [sites, setSites] = useState(() => read(SITES_KEY, seedSites))
  const [doubts, setDoubts] = useState(() => read(DOUBTS_KEY, seedDoubts))
  const [errors, setErrors] = useState(() => read(ERRORS_KEY, seedErrors))

  useEffect(() => {
    localStorage.setItem(SITES_KEY, JSON.stringify(sites))
  }, [sites])

  useEffect(() => {
    localStorage.setItem(DOUBTS_KEY, JSON.stringify(doubts))
  }, [doubts])

  useEffect(() => {
    localStorage.setItem(ERRORS_KEY, JSON.stringify(errors))
  }, [errors])

  const api = useMemo(() => {
    return {
      sites,
      doubts,
      errors,
      addSite(rawUrl) {
        const parsed = parseSite(rawUrl)
        if (!parsed) return { ok: false, message: 'Informe um endereço válido, como loja.com.br.' }
        if (sites.some((site) => site.domain === parsed.domain)) {
          return { ok: false, message: 'Esse site já está na lista do crawler.' }
        }
        setSites((current) => [
          {
            id: crypto.randomUUID(),
            url: parsed.url,
            domain: parsed.domain,
            active: true,
            lastStatus: 'novo',
            lastChecked: 'ainda não coletado',
          },
          ...current,
        ])
        return { ok: true }
      },
      toggleSite(id) {
        setSites((current) =>
          current.map((site) => (site.id === id ? { ...site, active: !site.active } : site)),
        )
      },
      removeSite(id) {
        setSites((current) => current.filter((site) => site.id !== id))
      },
      resolveDoubt(id, optionId) {
        const doubt = doubts.find((item) => item.id === id)
        setDoubts((current) =>
          current.map((item) =>
            item.id === id ? { ...item, status: 'resolved', choice: optionId } : item,
          ),
        )
        if (!doubt) return
        const stillOpen = doubts.some(
          (item) => item.id !== id && item.site === doubt.site && item.status === 'open',
        )
        if (stillOpen) return
        setSites((current) =>
          current.map((site) =>
            site.domain === doubt.site && site.lastStatus === 'duvida'
              ? { ...site, lastStatus: 'ok' }
              : site,
          ),
        )
      },
      retryError(id) {
        const failure = errors.find((item) => item.id === id)
        setErrors((current) =>
          current.map((item) => (item.id === id ? { ...item, retry: true } : item)),
        )
        if (!failure) return
        const stillFailing = errors.some(
          (item) => item.id !== id && item.site === failure.site && !item.retry,
        )
        if (stillFailing) return
        setSites((current) =>
          current.map((site) =>
            site.domain === failure.site && site.lastStatus === 'erro'
              ? { ...site, lastStatus: 'novo', lastChecked: 'nova tentativa agendada' }
              : site,
          ),
        )
      },
    }
  }, [doubts, errors, sites])

  return <CrawlerContext.Provider value={api}>{children}</CrawlerContext.Provider>
}

export function useCrawler() {
  const context = useContext(CrawlerContext)
  if (!context) throw new Error('useCrawler precisa estar dentro de CrawlerProvider')
  return context
}
