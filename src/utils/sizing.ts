import type { Gender, SizeSystem } from '../types/index.ts'

export const sizeSystems: SizeSystem[] = ['US M', 'US W', 'UK', 'EU', 'CM']

/** General conversion, keyed by US men's size. Individual brands vary. */
const eu: Record<string, number> = {
  '3.5': 35.5, '4': 36, '4.5': 36.5, '5': 37.5, '5.5': 38, '6': 38.5, '6.5': 39, '7': 40, '7.5': 40.5,
  '8': 41, '8.5': 42, '9': 42.5, '9.5': 43, '10': 44, '10.5': 44.5, '11': 45, '11.5': 45.5, '12': 46, '13': 47.5,
}

export const allSizes = Object.keys(eu).map(Number).sort((a, b) => a - b)

export function convertSize(size: number, system: SizeSystem): number {
  switch (system) {
    case 'US M': return size
    case 'US W': return size + 1.5
    case 'UK': return size - 1
    case 'EU': return eu[String(size)]
    case 'CM': return size + 18
  }
}

export const formatSize = (size: number, system: SizeSystem) => `${system} ${convertSize(size, system)}`

export const defaultSystem = (gender: Gender): SizeSystem => (gender === 'women' ? 'US W' : 'US M')

export const cmToInches = (cm: number) => (cm / 2.54).toFixed(1)
