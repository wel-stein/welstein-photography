import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Welstein Photography` : 'Welstein Photography | Weddings in Johor Bahru'
  }, [title])
}
