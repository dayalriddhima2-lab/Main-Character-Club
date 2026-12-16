import type { Room } from './types'

/**
 * The nine clickable things in the bedroom.
 * `hotspot` = x/y/w/h as a % of the 1536x1024 illustration, so the hit-areas stay glued to the
 * artwork at every size. Nudge them here if you ever swap in a new bedroom illustration (?debug shows outlines).
 *
 * NOTE: the supplied bedroom has no TV and no diary, so "television" is mapped to the poster wall
 * (the film-star posters) and "diary" to the open magazine on the bed. See README.
 */
export const rooms: Room[] = [
  { id: 'internet-diaries', object: 'Computer', title: 'INTERNET DIARIES', windowTitle: 'internet_diaries.exe', heading: 'terminally online, unfortunately.',
    blurb: 'memes, trends, group-chat discourse & our screen time (do not look at the number).', nav: 'computer', accent: '#B9A8E8',
    hotspot: { x: 63.2, y: 23.5, w: 11.2, h: 15.5, label: 'bottom' } },
  { id: 'aesthetic-files', object: 'Vanity', title: 'THE AESTHETIC FILES', windowTitle: 'aesthetic_files.doc', heading: 'get ready with us.',
    blurb: 'beauty, lifestyle aesthetics & the art of looking like you have a plan.', nav: 'vanity', accent: '#F58FC0',
    hotspot: { x: 76.5, y: 3.5, w: 23.5, h: 71, label: 'left' } },
  { id: 'culture-edit', object: 'Bookshelf', title: 'THE CULTURE EDIT', windowTitle: 'culture_edit.mag', heading: 'did you see what happened?',
    blurb: 'films, music, celebrities & the pop culture we can\'t stop discussing.', nav: 'bookshelf', accent: '#F9B97A',
    hotspot: { x: 65.2, y: 1.5, w: 13.5, h: 23.5, label: 'left' } },
  { id: 'creative-room', object: 'Open magazine', title: 'THE CREATIVE ROOM', windowTitle: 'creative_room.sketch', heading: 'wait, that\'s actually genius.',
    blurb: 'original campaign concepts, creative experiments & visual storytelling.', nav: 'diary', accent: '#F58FC0',
    hotspot: { x: 29.2, y: 64.5, w: 19, h: 9.5, label: 'bottom' } },
  { id: 'brand-behaviour', object: 'Desk', title: 'BRAND BEHAVIOUR', windowTitle: 'brand_behaviour.case', heading: 'why we buy what we buy.',
    blurb: 'advertising, branding, marketing observations & consumer psychology.', nav: 'desk', accent: '#C98B5E',
    hotspot: { x: 51.3, y: 37, w: 26, h: 20, label: 'bottom' } },
  { id: 'music', object: 'Record player', title: 'MUSIC FEATURES', windowTitle: 'now_spinning.mp3', heading: 'put something on.',
    blurb: 'playlists, liner notes & songs that have lived rent-free in our heads.', nav: 'record', accent: '#F58FC0',
    hotspot: { x: 0, y: 58, w: 17, h: 34, label: 'top' } },
  { id: 'bollywood-film', object: 'Poster wall (TV)', title: 'BOLLYWOOD & FILM', windowTitle: 'channel_surfing.tv', heading: 'girls, gather around.',
    blurb: 'Bollywood, cinema, rewatch rights & the dramatic umbrella moments.', nav: 'tv', accent: '#B9A8E8',
    hotspot: { x: 17.5, y: 7, w: 18.6, h: 29, label: 'bottom' } },
  { id: 'clubhouse', object: 'Telephone', title: 'CONTACT & COLLABORATIONS', windowTitle: 'contact_and_collabs.mail', heading: 'pick up. we\'re all here.',
    blurb: 'say hello, work with us, send a story or idea, suggest a topic.', nav: 'telephone', accent: '#F58FC0',
    hotspot: { x: 89.2, y: 64.2, w: 10.8, h: 14, label: 'left' } },
  { id: 'fashion', object: 'Wardrobe', title: 'FASHION', windowTitle: 'fashion_lookbook.jpg', heading: 'nothing to wear. everything to wear.',
    blurb: 'outfits, thrift hauls, trend cycles & dressing like it\'s a Tuesday premiere.', nav: 'wardrobe', accent: '#C98B5E',
    hotspot: { x: 0, y: 5, w: 17.5, h: 52, label: 'right' } },
]

export const roomById = (id: string) => rooms.find(r => r.id === id)
