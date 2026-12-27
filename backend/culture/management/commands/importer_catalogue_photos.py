import json
from datetime import date
from pathlib import Path

from django.conf import settings
from django.core.files import File
from django.core.management.base import BaseCommand

from culture.models import Lieu, Photo

CATALOGUE = Path(__file__).resolve().parents[2] / 'data' / 'catalogue_photos.json'
DOSSIER_IMAGES = Path(settings.BASE_DIR) / 'media_import'


class Command(BaseCommand):
    help = (
        'Importe le catalogue de photos (statut « À vérifier ») et rattache les '
        'fichiers présents dans backend/media_import/. Sans écraser l’existant.'
    )

    def handle(self, *args, **options):
        entrees = json.loads(CATALOGUE.read_text(encoding='utf-8'))
        crees = rattaches = 0

        for entree in entrees:
            try:
                lieu = Lieu.objects.get(slug=entree['lieu_slug'])
            except Lieu.DoesNotExist:
                self.stdout.write(self.style.WARNING(
                    f"Lieu introuvable : {entree['lieu_slug']} "
                    f"(photo ignorée : {entree['titre']})"
                ))
                continue

            photo = Photo.objects.filter(source_url=entree['source_url']).first()
            if photo is None:
                photo = Photo.objects.create(
                    lieu=lieu,
                    titre=entree['titre'],
                    titre_en=entree['titre_en'],
                    categorie=entree['categorie'],
                    texte_alternatif=entree['texte_alternatif'],
                    texte_alternatif_en=entree['texte_alternatif_en'],
                    auteur=entree['auteur'],
                    licence=entree['licence'],
                    source_nom='Wikimedia Commons',
                    source_url=entree['source_url'],
                    date_prise_vue=date.fromisoformat(entree['date_prise_vue']),
                    principale=entree['principale'],
                    ordre=entree['ordre'],
                    statut=Photo.Statut.A_VERIFIER,
                )
                crees += 1

            chemin = DOSSIER_IMAGES / entree['fichier_local']
            if not photo.fichier and chemin.exists():
                with chemin.open('rb') as f:
                    photo.fichier.save(chemin.name, File(f), save=True)
                rattaches += 1

        self.stdout.write(self.style.SUCCESS(
            f'{crees} photo(s) créée(s), {rattaches} fichier(s) rattaché(s). '
            'Toutes restent « À vérifier » : vérifiez-les dans l’admin.'
        ))