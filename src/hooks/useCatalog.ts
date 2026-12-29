import { use } from 'react'
import { loadCatalog } from '../services/catalog.ts'

/** Suspends until the catalogue is ready. Wrap callers in <Suspense>. */
export const useCatalog = () => use(loadCatalog())
