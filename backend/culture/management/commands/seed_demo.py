from django.core.management.base import BaseCommand
from culture.models import Region, Lieu, Pratique, Fete, Expression, Plat

REGIONS = [
    ('Maritime', 'maritime', 'Côte, lagunes et Lomé'),
    ('Plateaux', 'plateaux', 'Collines, forêts et Mont Agou'),
    ('Centrale', 'centrale', 'Carrefour entre le sud et le nord'),
    ('Kara', 'kara', 'Montagnes et traditions kabyè'),
    ('Savanes', 'savanes', 'Savane et architecture du Nord'),
]

# nom, slug, région, catégorie, latitude, longitude (coordonnées approximatives, à vérifier)
LIEUX = [
    ('Lomé', 'lome', 'maritime', 'ville', 6.1725, 1.2314),
    ('Mont Agou', 'mont-agou', 'plateaux', 'nature', 6.85, 0.75),
    ('Kara', 'kara-ville', 'kara', 'ville', 9.5511, 1.1861),
    ('Dapaong', 'dapaong', 'savanes', 'ville', 10.862, 0.208),
]


class Command(BaseCommand):
    help = 'Ajoute des données de démonstration (sans écraser l’existant).'

    def handle(self, *args, **options):
        regions = {}
        for nom, slug, description in REGIONS:
            region, _ = Region.objects.get_or_create(
                slug=slug, defaults={'nom': nom, 'description': description}
            )
            regions[slug] = region

        for nom, slug, region_slug, categorie, lat, lon in LIEUX:
            Lieu.objects.get_or_create(
                slug=slug,
                defaults={
                    'nom': nom,
                    'region': regions[region_slug],
                    'categorie': categorie,
                    'latitude': lat,
                    'longitude': lon,
                    'description_paysage': '[À rédiger]',
                },
            )

        Pratique.objects.get_or_create(
            titre='Saluer avant de demander',
            defaults={
                'categorie': 'salutations',
                'a_faire': 'Saluer chacun avant de poser une question.',
                'a_eviter': 'Aborder quelqu’un sans salutation.',
            },
        )
        Fete.objects.get_or_create(
            nom='Evala',
            defaults={'peuple': 'Kabyè', 'periode': '[À préciser]', 'region': regions['kara']},
        )
        Fete.objects.get_or_create(
            nom='Epe-Ekpe',
            defaults={'peuple': 'Guin', 'periode': '[À préciser]', 'region': regions['maritime']},
        )
        Expression.objects.get_or_create(
            langue='ewe', texte='Akpé', defaults={'traduction': 'Merci'}
        )
        Plat.objects.get_or_create(nom='Akoumé', defaults={'description': '[À rédiger]'})

        self.stdout.write(self.style.SUCCESS('Données de démo ajoutées.'))