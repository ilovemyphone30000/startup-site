import type { Show } from './types'
import { addDays } from '../lib/format'

// Dates are relative to today so the demo never goes stale. Ticket price is $25 throughout.
const s = (
  id: string, artistId: string, cityId: string, venue: string,
  days: number, capacity: number, sold: number,
): Show => ({ id, artistId, cityId, venue, date: addDays(days), capacity, sold, price: 25 })

export const shows: Show[] = [
  // Juniper Reyes
  s('jr-nyc', 'juniper-reyes', 'nyc', 'The Understudy', 6, 350, 350),
  s('jr-athens', 'juniper-reyes', 'athens', 'Foxglove Social', 9, 300, 128),
  s('jr-columbus', 'juniper-reyes', 'columbus', 'Brick & Reed', 17, 400, 190),
  s('jr-austin', 'juniper-reyes', 'austin', 'Pale Door', 31, 450, 110),
  s('jr-burlington', 'juniper-reyes', 'burlington', 'Halfmoon Room', 44, 200, 40),
  s('jr-athens-p', 'juniper-reyes', 'athens', 'Cinder Hall', -20, 300, 292),
  s('jr-columbus-p', 'juniper-reyes', 'columbus', 'Brick & Reed', -45, 400, 351),
  // Low Tide Choir
  s('lt-la', 'low-tide-choir', 'la', 'Lantern Yard', 12, 500, 500),
  s('lt-austin', 'low-tide-choir', 'austin', 'Pale Door', 5, 450, 232),
  s('lt-richmond', 'low-tide-choir', 'richmond', 'The Annex', 19, 350, 120),
  s('lt-annarbor', 'low-tide-choir', 'annarbor', 'Sunken Garden Club', 26, 250, 140),
  s('lt-athens', 'low-tide-choir', 'athens', 'Cinder Hall', 38, 300, 60),
  s('lt-austin-p', 'low-tide-choir', 'austin', 'Pale Door', -14, 450, 410),
  // The Paper Hours
  s('ph-nyc', 'the-paper-hours', 'nyc', 'Warehouse Nine', 21, 600, 600),
  s('ph-annarbor', 'the-paper-hours', 'annarbor', 'Sunken Garden Club', 8, 250, 241),
  s('ph-burlington', 'the-paper-hours', 'burlington', 'Halfmoon Room', 13, 200, 70),
  s('ph-columbus', 'the-paper-hours', 'columbus', 'Brick & Reed', 24, 400, 230),
  s('ph-richmond', 'the-paper-hours', 'richmond', 'The Annex', 40, 350, 80),
  s('ph-annarbor-p', 'the-paper-hours', 'annarbor', 'Sunken Garden Club', -9, 250, 250),
  // Dacia Moon
  s('dm-columbus', 'dacia-moon', 'columbus', 'Brick & Reed', 3, 400, 215),
  s('dm-richmond', 'dacia-moon', 'richmond', 'The Annex', 11, 350, 160),
  s('dm-athens', 'dacia-moon', 'athens', 'Foxglove Social', 23, 300, 130),
  s('dm-burlington', 'dacia-moon', 'burlington', 'Halfmoon Room', 29, 200, 95),
  s('dm-la', 'dacia-moon', 'la', 'Lantern Yard', 33, 500, 470),
  s('dm-richmond-p', 'dacia-moon', 'richmond', 'The Annex', -30, 350, 339),
  // Velvet Atlas
  s('va-richmond', 'velvet-atlas', 'richmond', 'The Annex', 15, 350, 130),
  s('va-austin', 'velvet-atlas', 'austin', 'Pale Door', 27, 450, 200),
]
