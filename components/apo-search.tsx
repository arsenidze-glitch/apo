'use client'

import { useSearchParams } from 'next/navigation'
import { Catalog } from './apo-catalog'

export function SearchResults() {
  const query = useSearchParams().get('q')?.trim().slice(0,100) ?? ''
  return <Catalog key={query} title={query ? `Результати пошуку: «${query}»` : 'Пошук товарів'} query={query}/>
}
