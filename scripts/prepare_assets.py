"""Organise + optimise the supplied artwork.
Usage: python3 scripts/prepare_assets.py <unzipped_assets_dir> <character_sheet.png>
Originals are never edited: results are written (as WebP) into src/assets/*.
Nav icons get their stray neighbouring-sketch/caption remnants masked out (largest object only)."""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

src, sheet = sys.argv[1], sys.argv[2]
out = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets')
for d in ('scene', 'objects', 'nav-icons', 'character'):
    os.makedirs(os.path.join(out, d), exist_ok=True)

def save(im, path, q=90):
    im.save(os.path.join(out, path), 'WEBP', quality=q, method=6)

# scene
save(Image.open(f'{src}/scene/bedroom_main_scene_full.png').convert('RGB'), 'scene/bedroom-main-scene.webp', 86)

# objects (descriptive, hyphenated names)
for f in os.listdir(f'{src}/objects'):
    save(Image.open(f'{src}/objects/{f}').convert('RGB'), 'objects/' + f.replace('_', '-').replace('.png', '.webp'), 92)

# nav icons: keep largest connected object, crop to it
names = {'computer':'computer','vanity':'vanity','bookshelf':'bookshelf','diary':'diary','desk':'desk',
         'record_player':'record-player','tv':'tv','telephone':'telephone','wardrobe':'wardrobe','armchair':'armchair'}
for k, v in names.items():
    im = Image.open(f'{src}/nav-icons/nav_{k}_lowres.png').convert('RGBA')
    a = np.array(im)
    solid = a[..., 3] > 150
    if k == 'bookshelf':  # a stray pink rule sits above the shelf in the source icon
        solid[:30, :] = False; solid[:, :8] = False
    if k == 'armchair':  # thin scan line on the right edge of the source icon
        solid[:, 300:] = False
    grown = ndi.binary_dilation(solid, iterations=3)
    lab, n = ndi.label(grown)
    sizes = ndi.sum(solid, lab, range(1, n + 1))
    keep = lab == (1 + int(np.argmax(sizes)))
    keep = ndi.binary_dilation(keep, iterations=4)
    if k == 'bookshelf':
        keep[:30, :] = False; keep[:, :8] = False
    if k == 'armchair':
        keep[:, 300:] = False
    a[..., 3] = np.where(keep, a[..., 3], 0)
    # trim the bottom caption remnants if any survived (keep component only)
    im2 = Image.fromarray(a)
    bbox = im2.getchannel('A').point(lambda p: 255 if p > 20 else 0).getbbox()
    im2 = im2.crop((max(bbox[0]-4,0), max(bbox[1]-4,0), min(bbox[2]+4, im2.width), min(bbox[3]+4, im2.height)))
    save(im2, f'nav-icons/nav-{v}.webp', 92)

# character: crops from the supplied reference sheet (source of truth for appearance)
g = Image.open(sheet).convert('RGB')
crops = {
 'portrait-main': (270, 45, 463, 245),
 'expression-tongue': (645, 40, 725, 125),
 'expression-shock': (727, 40, 801, 125),
 'expression-dreamy': (802, 40, 888, 125),
 'expression-bored': (705, 130, 800, 230),
 'expression-thinking': (800, 130, 888, 230),
 'outfit-corset-cargo': (935, 30, 1015, 245),
 'outfit-star-tee-skirt': (1010, 30, 1072, 245),
 'outfit-floral-dress': (1070, 30, 1145, 245),
 'outfit-oversized-sweater': (1137, 30, 1222, 245),
}
for k, box in crops.items():
    save(g.crop(box), f'character/{k}.webp', 94)
print('ok')
