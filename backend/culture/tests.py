from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.test import TestCase
from .models import Region, Lieu, Pratique, Expression, Signalement, Photo


class ApiTests(TestCase):
    def setUp(self):
        self.region = Region.objects.create(nom='Plateaux', slug='plateaux')
        self.lieu = Lieu.objects.create(
            nom='Mont Agou', slug='mont-agou', region=self.region, categorie='nature'
        )
        Pratique.objects.create(
            titre='Saluer avant de demander', categorie='salutations', lieu=self.lieu
        )
        Expression.objects.create(langue='ewe', texte='Akpé', traduction='Merci')

    def test_liste_regions(self):
        r = self.client.get('/api/regions/')
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json()['count'], 1)

    def test_detail_lieu_contient_ses_pratiques(self):
        r = self.client.get('/api/lieux/mont-agou/')
        self.assertEqual(r.status_code, 200)
        self.assertEqual(len(r.json()['pratiques']), 1)

    def test_filtre_lieux_par_categorie(self):
        nature = self.client.get('/api/lieux/?categorie=nature').json()
        ville = self.client.get('/api/lieux/?categorie=ville').json()
        self.assertEqual(nature['count'], 1)
        self.assertEqual(ville['count'], 0)

    def test_filtre_expressions_par_langue(self):
        ewe = self.client.get('/api/expressions/?langue=ewe').json()
        kabye = self.client.get('/api/expressions/?langue=kabye').json()
        self.assertEqual(ewe['count'], 1)
        self.assertEqual(kabye['count'], 0)

    def test_traduction_anglaise(self):
        self.region.nom_en = 'Plateaux Region'
        self.region.save()

        francais = self.client.get('/api/regions/').json()['results'][0]
        anglais = self.client.get('/api/regions/?lang=en').json()['results'][0]
        self.assertEqual(francais['nom'], 'Plateaux')
        self.assertEqual(anglais['nom'], 'Plateaux Region')

        detail = self.client.get('/api/lieux/mont-agou/?lang=en').json()
        self.assertEqual(detail['region_nom'], 'Plateaux Region')
        self.assertEqual(detail['nom'], 'Mont Agou')

    def test_photo_non_verifiee_masquee(self):
        self.lieu.image = 'lieux/test.jpg'
        self.lieu.image_credit = 'Auteur'
        self.lieu.save()

        detail = self.client.get('/api/lieux/mont-agou/').json()
        self.assertIsNone(detail['image'])
        self.assertEqual(detail['image_credit'], '')

        self.lieu.image_verifiee = True
        self.lieu.save()

        detail = self.client.get('/api/lieux/mont-agou/').json()
        self.assertIn('lieux/test.jpg', detail['image'])
        self.assertEqual(detail['image_credit'], 'Auteur')


class SignalementTests(TestCase):
    URL = '/api/signalements/'

    def test_creation(self):
        r = self.client.post(self.URL, {
            'page': '/fr/lieux/mont-agou',
            'message': 'Le nom est mal écrit sur cette fiche.',
            'langue': 'fr',
        })
        self.assertEqual(r.status_code, 201)
        self.assertEqual(Signalement.objects.count(), 1)
        self.assertEqual(Signalement.objects.first().statut, 'nouveau')

    def test_message_trop_court(self):
        r = self.client.post(self.URL, {'page': '/fr', 'message': 'court', 'langue': 'fr'})
        self.assertEqual(r.status_code, 400)
        self.assertEqual(Signalement.objects.count(), 0)

    def test_champ_piege_rempli_par_un_robot(self):
        r = self.client.post(self.URL, {
            'page': '/fr',
            'message': 'Message envoyé par un robot.',
            'langue': 'fr',
            'site_web': 'http://spam.example',
        })
        self.assertEqual(r.status_code, 201)
        self.assertEqual(Signalement.objects.count(), 0)


class PhotoTests(TestCase):
    def setUp(self):
        self.region = Region.objects.create(
            nom='Plateaux', slug='plateaux', nom_en='Plateaux Region'
        )
        self.lieu = Lieu.objects.create(
            nom='Mont Agou', slug='mont-agou', region=self.region, categorie='nature'
        )

    def creer_photo(self, **extra):
        valeurs = dict(
            lieu=self.lieu,
            titre='Pic d’Agou',
            fichier='mediatheque/agou.jpg',
            auteur='Auteur Test',
            licence='cc-by-sa-4.0',
            source_nom='Wikimedia Commons',
            source_url='https://commons.wikimedia.org/wiki/File:Agou.jpg',
            texte_alternatif='Le pic d’Agou',
        )
        valeurs.update(extra)
        return Photo.objects.create(**valeurs)

    def test_photo_non_verifiee_invisible(self):
        self.creer_photo()
        self.assertEqual(self.client.get('/api/photos/').json()['count'], 0)
        self.assertEqual(self.client.get('/api/mediatheque/').json(), [])

    def test_photo_verifiee_visible_avec_credit(self):
        self.creer_photo(statut='verifiee')
        donnees = self.client.get('/api/photos/').json()
        self.assertEqual(donnees['count'], 1)
        self.assertEqual(
            donnees['results'][0]['credit'],
            'Auteur Test, CC BY-SA 4.0, Wikimedia Commons',
        )

    def test_le_lieu_utilise_la_photo_principale(self):
        self.creer_photo(statut='verifiee', principale=True)
        detail = self.client.get('/api/lieux/mont-agou/').json()
        self.assertIn('mediatheque/agou.jpg', detail['image'])
        self.assertEqual(detail['image_credit'], 'Auteur Test')
        self.assertEqual(len(detail['photos']), 1)

    def test_verification_exige_les_credits(self):
        photo = Photo(lieu=self.lieu, titre='Sans crédit', statut='verifiee')
        with self.assertRaises(ValidationError):
            photo.clean()

    def test_une_seule_photo_principale_par_lieu(self):
        self.creer_photo(principale=True)
        with self.assertRaises(IntegrityError):
            with transaction.atomic():
                self.creer_photo(
                    principale=True,
                    source_url='https://commons.wikimedia.org/wiki/File:Autre.jpg',
                )

    def test_mediatheque_rangee_par_region_et_destination(self):
        self.creer_photo(statut='verifiee')
        francais = self.client.get('/api/mediatheque/').json()
        anglais = self.client.get('/api/mediatheque/?lang=en').json()
        self.assertEqual(francais[0]['nom'], 'Plateaux')
        self.assertEqual(anglais[0]['nom'], 'Plateaux Region')
        self.assertEqual(francais[0]['destinations'][0]['slug'], 'mont-agou')
        self.assertEqual(
            francais[0]['destinations'][0]['photos'][0]['titre'], 'Pic d’Agou'
        )