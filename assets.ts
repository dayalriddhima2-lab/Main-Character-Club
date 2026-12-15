import scene from './assets/scene/bedroom-main-scene.webp'
import bookshelf from './assets/objects/bookshelf-ivy.webp'
import bunny from './assets/objects/bunny-plush.webp'
import cameraCandle from './assets/objects/camera-candle.webp'
import denimJacket from './assets/objects/desk-chair-denim-jacket.webp'
import computerLamp from './assets/objects/desk-computer-lamp.webp'
import girlOnBed from './assets/objects/girl-on-bed-hero-pose.webp'
import magazines from './assets/objects/magazines-cd-pile.webp'
import posters from './assets/objects/poster-wall.webp'
import recordPlayer from './assets/objects/record-player.webp'
import telephone from './assets/objects/telephone-table.webp'
import vanity from './assets/objects/vanity-mirror.webp'
import wardrobe from './assets/objects/wardrobe.webp'
import windowImg from './assets/objects/window-curtains.webp'

import navArmchair from './assets/nav-icons/nav-armchair.webp'
import navBookshelf from './assets/nav-icons/nav-bookshelf.webp'
import navComputer from './assets/nav-icons/nav-computer.webp'
import navDesk from './assets/nav-icons/nav-desk.webp'
import navDiary from './assets/nav-icons/nav-diary.webp'
import navRecord from './assets/nav-icons/nav-record-player.webp'
import navTelephone from './assets/nav-icons/nav-telephone.webp'
import navTv from './assets/nav-icons/nav-tv.webp'
import navVanity from './assets/nav-icons/nav-vanity.webp'
import navWardrobe from './assets/nav-icons/nav-wardrobe.webp'

import portrait from './assets/character/portrait-main.webp'
import exTongue from './assets/character/expression-tongue.webp'
import exShock from './assets/character/expression-shock.webp'
import exDreamy from './assets/character/expression-dreamy.webp'
import exBored from './assets/character/expression-bored.webp'
import exThinking from './assets/character/expression-thinking.webp'
import ofCorset from './assets/character/outfit-corset-cargo.webp'
import ofTee from './assets/character/outfit-star-tee-skirt.webp'
import ofFloral from './assets/character/outfit-floral-dress.webp'
import ofSweater from './assets/character/outfit-oversized-sweater.webp'

export const sceneImg = scene

export const img = {
  bookshelf, bunny, cameraCandle, denimJacket, computerLamp, girlOnBed, magazines, posters,
  recordPlayer, telephone, vanity, wardrobe, window: windowImg,
}

export const navIcons: Record<string, string> = {
  armchair: navArmchair, bookshelf: navBookshelf, computer: navComputer, desk: navDesk, diary: navDiary,
  record: navRecord, telephone: navTelephone, tv: navTv, vanity: navVanity, wardrobe: navWardrobe,
}

export const character = {
  portrait,
  expressions: { tongue: exTongue, shock: exShock, dreamy: exDreamy, bored: exBored, thinking: exThinking },
  outfits: { corset: ofCorset, tee: ofTee, floral: ofFloral, sweater: ofSweater },
}
