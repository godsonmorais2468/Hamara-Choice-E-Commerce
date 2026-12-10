import { useRouteLoaderData } from 'react-router'
import type { Catalog } from '../types/catalog.ts'

/** The catalogue, loaded once by the root route. */
export const useCatalog = () => useRouteLoaderData('root') as Catalog
