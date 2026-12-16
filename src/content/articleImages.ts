/**
 * Image manifest for the nine editorial articles.
 * Files live in public/images/articles/<section>/<article>/{hero,detail-01,detail-02}.webp.
 * ONLY files that exist are listed here. Slots with no supplied image are simply left out
 * (see README → "Missing article images").
 */
export interface ArticleImage { src: string; w: number; h: number; alt: string; caption?: string }
export interface ArticleImages { hero: ArticleImage; details: ArticleImage[] }

const base = import.meta.env.BASE_URL
const im = (dir: string, slot: 'hero' | 'detail-01' | 'detail-02', w: number, h: number, alt: string, caption?: string): ArticleImage =>
  ({ src: `${base}images/articles/${dir}/${slot}.webp`, w, h, alt, caption })

export const articleImages: Record<string, ArticleImages> = {
  'songs-remember-us': {
    hero: im('music/songs-remember-us', 'hero', 736, 739, 'A streaming-app lyric card for “lacy” by Olivia Rodrigo laid over a soft photo of a woman with curled blonde hair, a heart locket and a cameo necklace.'),
    details: [im('music/songs-remember-us', 'detail-01', 736, 730, 'A young woman in white headphones, tinted glasses and a pink printed tee, photographed in a purple-lit room.')],
  },
  'listening-to-albums': {
    hero: im('music/listening-to-albums', 'hero', 736, 414, 'A pink phone now-playing screen showing “Close To You” by Gracie Abrams, with a star as the progress marker at 1:34.'),
    details: [im('music/listening-to-albums', 'detail-01', 736, 736, 'A pink-toned graphic of the band The NBHD: five black-and-white portrait frames with signatures above them, next to the band’s house logo.')],
  },
  'interesting-music-taste': {
    hero: im('music/interesting-music-taste', 'hero', 736, 534, 'A woman with wavy blonde hair in a sparkly pink cardigan holds up one finger, which stands in for the “I” in the faded pink words “love music”.'),
    details: [im('music/interesting-music-taste', 'detail-01', 736, 515, 'A smiling young woman holding a colourful scribbled drawing, captioned “life is hard but my playlists are harder”.')],
  },
  'heroine-wardrobe': {
    hero: im('bollywood-film/heroine-wardrobe', 'hero', 736, 414, 'A woman in a sparkling gold outfit runs alongside a maroon train while a man reaches out from the open door.'),
    details: [
      im('bollywood-film/heroine-wardrobe', 'detail-01', 600, 828, 'A woman in an orange saree and a man in a sheer orange shirt stand under polka-dot umbrellas.'),
      im('bollywood-film/heroine-wardrobe', 'detail-02', 589, 673, 'A woman in a blush tulle strapless gown mid-twirl in a baroque hall lined with portraits.'),
    ],
  },
  'soundtrack-bigger-than-film': {
    hero: im('bollywood-film/soundtrack-bigger-than-film', 'hero', 736, 552, 'A pile of DVD and VCD cases on a tiled floor, including Kal Ho Naa Ho and other Hindi film covers, with loose discs among them.'),
    details: [],
  },
  'ordinary-life-cinematic': {
    hero: im('bollywood-film/ordinary-life-cinematic', 'hero', 736, 560, 'A widescreen film-frame still: a man and a woman sit on the floor with their chins on their hands, looking up.'),
    details: [im('bollywood-film/ordinary-life-cinematic', 'detail-01', 736, 716, 'A film still in a candle-lit great hall: two boys play chess while a girl in a striped scarf watches.')],
  },
  'personal-style': {
    hero: im('fashion/personal-style', 'hero', 430, 724, 'A woman at night in a yellow embellished kurta and sharara, her dupatta blurring in motion.'),
    details: [
      im('fashion/personal-style', 'detail-01', 735, 610, 'A woman seated in a pink sequin saree, wearing stacks of silver bangles.'),
      im('fashion/personal-style', 'detail-02', 735, 489, 'A purple sparkly lehenga and crop top, caught in motion blur.'),
    ],
  },
  'thrift-aesthetic': {
    hero: im('fashion/thrift-aesthetic', 'hero', 736, 933, 'An outfit-breakdown graphic titled “Running Errands” that lists each piece with its brand, with captions noting items bought second-hand on Depop.'),
    details: [],
  },
  'fashion-assignments': {
    hero: im('fashion/fashion-assignments', 'hero', 735, 980, 'A fashion catalogue spread titled “Spring New Arrivals”, labelled 2026 SS.'),
    details: [im('fashion/fashion-assignments', 'detail-01', 325, 448, 'A woman in a blue sequin lace off-shoulder mini top.')],
  },
}
