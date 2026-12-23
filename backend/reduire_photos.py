from pathlib import Path
from PIL import Image, ImageOps

DOSSIER = Path('media_import')
SORTIE = DOSSIER / 'web'
SORTIE.mkdir(exist_ok=True)

for fichier in sorted(DOSSIER.glob('*.jpg')):
    with Image.open(fichier) as image:
        image = ImageOps.exif_transpose(image)
        image.thumbnail((1920, 1920))
        image.convert('RGB').save(SORTIE / fichier.name, 'JPEG', quality=82, optimize=True)
    avant = fichier.stat().st_size // 1024
    apres = (SORTIE / fichier.name).stat().st_size // 1024
    print(f'{fichier.name} : {avant} Ko -> {apres} Ko')