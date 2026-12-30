"""Trim the real BHC packshots and export them as WebP for the product hero grid (Ver 2). Run from the repo root."""
import numpy as np
from PIL import Image
from scipy import ndimage
P, S, U = 'assets/product-pages/', 'assets/product-subpages/', 'assets/portfolio-motion/'
M = 'assets/uat-sync-v79/media/'
SRC = {
    'syrup-chai': S + '9cbab93fe312c0418302.png', 'mia-khoang-chat': M + 'e3ae9f6920eff6.png',
    'co-ba': S + 'b2678288faf731bb40a4.png', 'organic-hu': U + 'unique-20.png',
    'cocoxim': P + 'coco-xiem-xanh-1l.png', 'syrup-tui': S + 'd283cb260dc741c740ea.png',
    'gao-daily': M + '01241612f9a320.webp', 'mom-cooks': P + 'mom-cooks-400ml.png',
    'pure': U + 'unique-23.png', 'lam-banh': M + '2094be30b1f951.png',
    'cane-fresh': U + 'unique-18.png', 'nu-hoang': S + '82dfd3cf85a36915f414.png',
    'mia-thien-nhien': S + '6cc0db27a1e9814296ee.png', 'dakai': U + 'unique-27.png',
    'tsu': U + 'unique-24.png', 'xim': U + 'unique-04.png',
}
for name, path in SRC.items():
    im = Image.open(path).convert('RGBA')
    # Keep only the pack itself: drop stray specks and the baked-in soft shadow (the page adds its own shadow).
    a = np.array(im.getchannel('A'))
    lab, n = ndimage.label(a > 150)
    core = lab == 1 + np.argmax(ndimage.sum(a > 150, lab, range(1, n + 1)))
    a[~ndimage.binary_dilation(core, iterations=1)] = 0
    im.putalpha(Image.fromarray(a))
    im = im.crop(im.getchannel('A').getbbox())
    im.thumbnail((640, 760), Image.LANCZOS)
    im.save(f'assets/ecosystem-v113/{name}.webp', quality=88, method=6)
    print(name, im.size)
