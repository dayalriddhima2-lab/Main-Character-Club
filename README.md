# The Main Character Club

React + TypeScript + Vite. Run `npm install`, then `npm run dev`. `npm run build` makes `dist/`; `npm run build:single` makes one self-contained `dist-single/index.html`.

## Where to edit
- Music: `src/content/tracks.ts` (the MP3 lives in `src/assets/audio/`). One persistent `<audio>` element is created in `src/lib/audio.tsx`.
- Featured articles (full text): `src/content/featured.ts`. Recurring series: `src/content/series.ts`.
- The nine editorial articles (Music, Bollywood & Film, Fashion) with their Sources lists: `src/content/articles.ts`. Body markup: blank line = paragraph, `### ` = subheading.
- Article photos: `public/images/articles/<section>/<article>/{hero,detail-01,detail-02}.webp`, registered (size + alt text) in `src/content/articleImages.ts`. Only files that exist are listed. Untouched originals are in `assets-originals/article-images/`.
- Rooms, titles and bedroom hotspot positions: `src/content/rooms.ts`. Open the site with `?debug` to see the green hotspot outlines.
- Contact email (Contact & Collaborations window): `src/lib/config.ts`
- Artwork: `src/assets/*`, registered in `src/assets.ts`. `scripts/prepare_assets.py` rebuilds the optimised WebP files from the original ZIP.

## Known limitations
- No backend. The Contact & Collaborations buttons are `mailto:` links to dayalriddhima2@gmail.com; they open the visitor's email app and may do nothing in some embedded previews, so the address is also shown as copyable text.
- Newsletter sign-up and polls were removed for launch.
- Music plays only after a visitor presses Play (browsers block autoplay with sound).
- The bedroom has no TV or diary, so TV (Bollywood & Film) maps to the poster wall and diary (Creative Room) to the open magazine on the bed.
- Not in the ZIP batch: section banners, UI frames, cursors, textures, stickers. Simple CSS/SVG stand-ins are used (`src/components/Doodles.tsx`); swap them when you have the artwork.
- Character expressions and outfits are cropped from the reference sheet, so they are small.

## Missing article images
The nine article folders under `public/images/articles/` hold every supplied image that fit. These slots have no image yet (each folder keeps a `.gitkeep`). Add a `.webp` with the exact filename, then add an entry in `src/content/articleImages.ts`:

| Slot | Suggested image |
|---|---|
| music/songs-remember-us/detail-02 | A vintage walkman, cassette or old headphones photo (a "first playlist" feel) |
| music/listening-to-albums/detail-02 | A vinyl record sleeve or a tracklist screenshot |
| music/interesting-music-taste/detail-02 | A "top artists" or shared-playlist screenshot, or a stack of mixtape CDs |
| bollywood-film/soundtrack-bigger-than-film/detail-01, detail-02 | A cassette/jukebox shot, a song-sequence film still, or a wedding-dance moment |
| bollywood-film/ordinary-life-cinematic/detail-02 | A chai-on-a-ledge or window-light still, or a film-grain street photo |
| fashion/thrift-aesthetic/detail-01, detail-02 | A thrift rack / market stall photo and a close-up of a second-hand jacket or saree |
| fashion/fashion-assignments/detail-02 | A "core" aesthetics collage or a trend-forecast board |

Supplied images not used in any article (kept in `assets-originals/article-images/`): brand_behaviour_1-4, creative_room_3 and 5, internet_diaries_2-5, aesthetic_file_1-4. The supplied images are third-party stills, ads and memes; make sure you have the right to publish them.
