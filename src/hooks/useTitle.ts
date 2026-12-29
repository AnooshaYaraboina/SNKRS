import { useEffect } from 'react'

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title === 'SNKRS' ? 'SNKRS: wear them out' : `${title} | SNKRS`
  }, [title])
}
