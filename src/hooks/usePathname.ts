import { useEffect, useState } from 'react'
import { normalizePath, type AppPath } from '../lib/routing'

export function usePathname(initialPath: string = '/'): AppPath {
  const [path, setPath] = useState<AppPath>(() =>
    typeof window === 'undefined'
      ? normalizePath(initialPath)
      : normalizePath(window.location.pathname),
  )

  useEffect(() => {
    const sync = () => setPath(normalizePath(window.location.pathname))
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  return path
}
