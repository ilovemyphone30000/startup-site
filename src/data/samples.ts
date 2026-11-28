import type { Signal } from './types'
import { addDays } from '../lib/format'

// Sample "exports" for the Sources tab. They mimic the real file formats so the same
// parsers run on them. Artists are the fictional demo artists.
const secs = (days: number) => Math.floor((Date.now() + days * 864e5) / 1000)
const iso = (days: number) => new Date(Date.now() + days * 864e5).toISOString()

/** Shape of following.json from Instagram's "Download your information" export. */
export const sampleInstagramJson = () =>
  JSON.stringify({
    relationships_following: [
      ['velvetatlas.demo', -500], ['juniperreyes.demo', -300], ['lowtidechoir.demo', -90], ['paperhours.demo', -40],
      ['daciamoon.demo', -400], ['some.other.account', -50],
    ].map(([value, d]) => ({
      title: '', media_list_data: [],
      string_list_data: [{ href: `https://www.instagram.com/${value}`, value, timestamp: secs(d as number) }],
    })),
  })

/** Shape of Streaming_History_Audio_*.json from Spotify's extended streaming history. */
export const sampleSpotifyJson = () => {
  const rows: object[] = []
  for (const [artist, first, plays] of [
    ['Velvet Atlas', -520, 25], ['Juniper Reyes', -310, 30], ['Low Tide Choir', -250, 40], ['The Paper Hours', -30, 12],
    ['Dacia Moon', -100, 8], ['Some Other Band', -500, 20],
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
  lastfm: [sig('lastfm', 'Dacia Moon', -420, 300), sig('lastfm', 'The Paper Hours', -35, 120)],
  discogs: [sig('discogs', 'The Paper Hours', -60, 2), sig('discogs', 'Juniper Reyes', -200, 1)],
  setlistfm: [sig('setlistfm', 'Velvet Atlas', -759, 1), sig('setlistfm', 'Juniper Reyes', -20, 1), sig('setlistfm', 'Low Tide Choir', -14, 1)],
  dice: [sig('dice', 'Low Tide Choir', -14, 1), sig('dice', 'Dacia Moon', -30, 1)],
}
