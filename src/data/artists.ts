import type { Artist } from './types'
import { addDays } from '../lib/format'

// The five names are invented placeholders for the class demo. Every date, venue, sales figure and
// fan below is made up. Nothing here describes these artists' real shows or sales.
export const AGENCY = 'Demo Agency (fictional)'

const demo = (id: string, name: string, ig: string, early: number): Artist =>
  ({ id, name, genre: 'Demo data', blurb: '', ig, earlyCutoff: addDays(early) })

export const artists: Artist[] = [
  demo('juniper-reyes', 'Juniper Reyes', 'juniperreyes.demo', -120),
  demo('low-tide-choir', 'Low Tide Choir', 'lowtidechoir.demo', -200),
  demo('the-paper-hours', 'The Paper Hours', 'paperhours.demo', -90),
  demo('dacia-moon', 'Dacia Moon', 'daciamoon.demo', -150),
  demo('velvet-atlas', 'Velvet Atlas', 'velvetatlas.demo', -200),
]
