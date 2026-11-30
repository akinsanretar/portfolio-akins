"""
Outil images du portfolio (à lancer depuis la racine du projet) :

    python tools/images.py            # convertit les images lourdes en WebP + met à jour image-sizes.js
    python tools/images.py --sizes    # met seulement à jour assets/js/image-sizes.js

1. Conversion WebP : chaque image .jpg/.jpeg/.png de assets/images de plus de 40 Ko reçoit une
   copie .webp à côté (l'original est conservé). La copie n'est gardée que si elle est plus légère.
   Les images utilisées hors du site (aperçu de partage og-image, icônes) restent telles quelles.
2. Dimensions : assets/js/image-sizes.js liste la largeur et la hauteur de chaque image, pour que
   les scripts ajoutent width/height aux <img> qu'ils créent (la place est réservée avant le
   chargement, la page ne « saute » plus).

Nécessite Pillow : pip install pillow
"""
import json
import os
import sys

from PIL import Image, ImageOps

ROOT = 'assets/images'
MIN_BYTES = 40 * 1024
KEEP_AS_IS = {'og-image.jpg', 'favicon-32.png', 'icon-192.png', 'apple-touch-icon.png'}


def to_webp(path):
    """Crée path.webp si le résultat est plus léger ; renvoie le chemin créé ou None."""
    out = os.path.splitext(path)[0] + '.webp'
    im = ImageOps.exif_transpose(Image.open(path))
    has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    im = im.convert('RGBA' if has_alpha else 'RGB')
    if path.lower().endswith('.png'):
        # Logos et détourages : qualité élevée pour garder des contours nets
        im.save(out, 'WEBP', quality=90, method=6)
    else:
        im.save(out, 'WEBP', quality=82, method=6)
    if os.path.getsize(out) >= os.path.getsize(path):
        os.remove(out)
        return None
    return out


def convert_all():
    done = []
    for folder, _, files in os.walk(ROOT):
        for name in sorted(files):
            path = os.path.join(folder, name).replace('\\', '/')
            if name in KEEP_AS_IS or not name.lower().endswith(('.jpg', '.jpeg', '.png')):
                continue
            if os.path.getsize(path) < MIN_BYTES:
                continue
            out = to_webp(path)
            if out:
                done.append((path, os.path.getsize(path), os.path.getsize(out)))
    for path, before, after in done:
        print('%-60s %5d Ko -> %4d Ko' % (path, before // 1024, after // 1024))
    return done


def write_sizes():
    sizes = {}
    for folder, _, files in os.walk(ROOT):
        for name in sorted(files):
            if not name.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
                continue
            path = os.path.join(folder, name).replace('\\', '/')
            with Image.open(path) as im:
                w, h = ImageOps.exif_transpose(im).size
            sizes[path] = [w, h]
    js = (
        '/**\n'
        ' * Dimensions des images (généré par tools/images.py, ne pas modifier à la main).\n'
        ' * imgSize(chemin) renvoie \' width="…" height="…"\' à ajouter dans une balise <img> :\n'
        ' * le navigateur réserve la place de l\'image avant son chargement.\n'
        ' */\n'
        'window.IMG_SIZES = ' + json.dumps(sizes, indent=0, ensure_ascii=False) + ';\n'
        'window.imgSize = function (src) {\n'
        '  var s = window.IMG_SIZES[String(src).split(\'?\')[0]];\n'
        '  return s ? \' width="\' + s[0] + \'" height="\' + s[1] + \'"\' : \'\';\n'
        '};\n'
    )
    with open('assets/js/image-sizes.js', 'w', encoding='utf-8', newline='\n') as f:
        f.write(js)
    print('assets/js/image-sizes.js : %d images' % len(sizes))


if __name__ == '__main__':
    if '--sizes' not in sys.argv:
        convert_all()
    write_sizes()
