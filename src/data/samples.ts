import type { Signal } from './types'
import { addDays } from '../lib/format'

// Sample "exports" for the Sources tab. They mimic the real file formats so the same
// parsers run on them. Listening data is made up.
const secs = (days: number) => Math.floor((Date.now() + days * 864e5) / 1000)
const iso = (days: number) => new Date(Date.now() + days * 864e5).toISOString()

/** Shape of following.json from Instagram's "Download your information" export. */
export const sampleInstagramJson = () =>
  JSON.stringify({
    relationships_following: [
      ['emmaogier.demo', -300], ['mjlenderman.demo', -90], ['nudey.demo', -40],
      ['geese.demo', -400], ['some.other.account', -50],
    ].map(([value, d]) => ({
      title: '', media_list_data: [],
      string_list_data: [{ href: `https://www.instagram.com/${value}`, value, timestamp: secs(d as number) }],
    })),
  })

/** Shape of Streaming_History_Audio_*.json from Spotify's extended streaming history. */
export const sampleSpotifyJson = () => {
  const rows: object[] = []
  for (const [artist, first, plays] of [
    ['Emma Ogier', -310, 30], ['MJ Lenderman', -250, 40], ['Nudey', -30, 12],
    ['Geese', -100, 8], ['Some Other Band', -500, 20],
  ] as const) {
    for (let i = 0; i < plays; i++) {
      rows.push({
        ts: iso(first + Math.min(i, -first - 1)), ms_played: 180000,
        master_metadata_track_name: `Track ${i + 1}`, master_metadata_album_artist_name: artist,
      })
    }
  }
  return JSON.stringify(rows)
}

const sig = (source: Signal['source'], artist: string, days: number, count: number): Signal =>
  ({ source, artist, firstSeen: addDays(days), count })

/** Mock connectors. No network calls happen anywhere. */
export const sampleSignals: Record<'lastfm' | 'discogs' | 'dice' | 'setlistfm', Signal[]> = {
  lastfm: [sig('lastfm', 'Geese', -420, 300), sig('lastfm', 'Nudey', -35, 120)],
  discogs: [sig('discogs', 'Nudey', -60, 2), sig('discogs', 'Emma Ogier', -200, 1)],
  setlistfm: [sig('setlistfm', 'Geese', -759, 1), sig('setlistfm', 'Emma Ogier', -20, 1), sig('setlistfm', 'MJ Lenderman', -14, 1)],
  dice: [sig('dice', 'MJ Lenderman', -14, 1), sig('dice', 'Geese', -30, 1)],
}
