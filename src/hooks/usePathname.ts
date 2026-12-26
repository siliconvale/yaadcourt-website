import { useEffect, useState } from 'react'
import { normalizePath, type AppPath } from '../lib/routing'

export function usePathname(): AppPath {
  const [path, setPath] = useState<AppPath>(() =>
    typeof window === 'undefined' ? '/' : normalizePath(window.location.pathname),
  )

  useEffect(() => {
    const sync = () => setPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  return path
}
