import type { Artist } from './types'
import { addDays } from '../lib/format'

// Real artist names used as demo examples. Every date, sales figure and fan below is made up.
// Nothing here describes these artists' real shows or sales.
export const AGENCY = 'Demo Agency (fictional)'

const demo = (id: string, name: string, ig: string, early: number): Artist =>
  ({ id, name, genre: 'Demo data', blurb: '', ig, earlyCutoff: addDays(early) })

export const artists: Artist[] = [
  demo('emma-ogier', 'Emma Ogier', 'emmaogier.demo', -120),
  demo('mj-lenderman', 'MJ Lenderman', 'mjlenderman.demo', -200),
  demo('nudey', 'Nudey', 'nudey.demo', -90),
  demo('geese', 'Geese', 'geese.demo', -150),
]
