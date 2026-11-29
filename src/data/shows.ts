import type { Show } from './types'
import { addDays } from '../lib/format'

// Dates are relative to today so the demo never goes stale. Ticket price is $25 throughout.
const s = (
  id: string, artistId: string, cityId: string, venue: string,
  days: number, capacity: number, sold: number,
): Show => ({ id, artistId, cityId, venue, date: addDays(days), capacity, sold, price: 25 })

export const shows: Show[] = [
  // Emma Ogier
  s('eo-nyc', 'emma-ogier', 'nyc', 'Bowery Ballroom', 6, 350, 350),
  s('eo-athens', 'emma-ogier', 'athens', '40 Watt Club', 9, 300, 128),
  s('eo-columbus', 'emma-ogier', 'columbus', 'A&R Music Bar', 17, 400, 190),
  s('eo-austin', 'emma-ogier', 'austin', 'Mohawk', 31, 450, 110),
  s('eo-burlington', 'emma-ogier', 'burlington', 'Higher Ground', 44, 200, 40),
  s('eo-athens-p', 'emma-ogier', 'athens', 'Georgia Theatre', -20, 300, 292),
  s('eo-columbus-p', 'emma-ogier', 'columbus', 'A&R Music Bar', -45, 400, 351),
  // MJ Lenderman
  s('mj-la', 'mj-lenderman', 'la', 'Troubadour', 12, 500, 500),
  s('mj-austin', 'mj-lenderman', 'austin', 'Mohawk', 5, 450, 232),
  s('mj-richmond', 'mj-lenderman', 'richmond', 'The Camel', 19, 350, 120),
  s('mj-annarbor', 'mj-lenderman', 'annarbor', 'The Blind Pig', 26, 250, 140),
  s('mj-athens', 'mj-lenderman', 'athens', 'Georgia Theatre', 38, 300, 60),
  s('mj-austin-p', 'mj-lenderman', 'austin', 'Mohawk', -14, 450, 410),
  // Nudey
  s('nu-nyc', 'nudey', 'nyc', 'Music Hall of Williamsburg', 21, 600, 600),
  s('nu-annarbor', 'nudey', 'annarbor', 'The Blind Pig', 8, 250, 241),
  s('nu-burlington', 'nudey', 'burlington', 'Higher Ground', 13, 200, 70),
  s('nu-columbus', 'nudey', 'columbus', 'A&R Music Bar', 24, 400, 230),
  s('nu-richmond', 'nudey', 'richmond', 'The Camel', 40, 350, 80),
  s('nu-annarbor-p', 'nudey', 'annarbor', 'The Blind Pig', -9, 250, 250),
  // Geese
  s('ge-columbus', 'geese', 'columbus', 'A&R Music Bar', 3, 400, 215),
  s('ge-richmond', 'geese', 'richmond', 'The Camel', 11, 350, 160),
  s('ge-athens', 'geese', 'athens', '40 Watt Club', 23, 300, 130),
  s('ge-burlington', 'geese', 'burlington', 'Higher Ground', 29, 200, 95),
  s('ge-la', 'geese', 'la', 'Troubadour', 33, 500, 470),
  s('ge-richmond-p', 'geese', 'richmond', 'The Camel', -30, 350, 339),
]
