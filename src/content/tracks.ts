import duvet from '../assets/audio/Duvet_-_Acoustic.mp3'

/**
 * 🎵 Background music. This is the ONLY place the audio is wired up.
 * To change the song: drop a new .mp3 into src/assets/audio/, import it above and edit/add an entry below.
 * With one entry the player loops that song; with several it shows previous / next buttons and plays them in order.
 *
 * `title` starts as the uploaded file's name (Duvet_-_Acoustic.mp3, with the underscores shown as spaces).
 * `artist` is read from the ID3 tag embedded in the uploaded file ("Bôa - Topic"). Change either whenever you like.
 */
export interface Track { src: string; file: string; title: string; artist?: string }

export const tracks: Track[] = [
  { src: duvet, file: 'Duvet_-_Acoustic.mp3', title: 'Duvet - Acoustic', artist: 'Bôa - Topic' },
]
