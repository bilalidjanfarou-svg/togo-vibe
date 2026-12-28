from django.db import models
from django.conf import settings
from django.core.exceptions import ValidationError


class Region(models.Model):
    nom = models.CharField(max_length=80, unique=True)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    nom_en = models.CharField(max_length=80, blank=True)
    description_en = models.TextField(blank=True)
    class Meta:
        ordering = ['nom']

    def __str__(self):
        return self.nom


class Lieu(models.Model):
    class Categorie(models.TextChoices):
        NATURE = 'nature', 'Nature'
        VILLE = 'ville', 'Ville'
        CULTUREL = 'culturel', 'Site culturel'
        MARCHE = 'marche', 'Marché'

    nom = models.CharField(max_length=120)
    slug = models.SlugField(unique=True)
    region = models.ForeignKey(Region, on_delete=models.PROTECT, related_name='lieux')
    categorie = models.CharField(max_length=20, choices=Categorie.choices)
    description_paysage = models.TextField(blank=True)
    infos_pratiques = models.TextField(blank=True)
    nom_en = models.CharField(max_length=120, blank=True)
    description_paysage_en = models.TextField(blank=True)
    infos_pratiques_en = models.TextField(blank=True)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    image_url = models.URLField(blank=True)
    image = models.ImageField(upload_to='lieux/', blank=True)
    image_credit = models.CharField(
        max_length=200, blank=True, help_text='Auteur ou source de la photo'
    )
    image_licence = models.CharField(
        max_length=100,
        blank=True,
        help_text='Ex. : Photo personnelle, CC BY-SA 4.0, Autorisation écrite',
    )
    image_source_url = models.URLField(
        blank=True, help_text='Adresse de la page d’origine (utile pour vos archives)'
    )
    image_verifiee = models.BooleanField(
        default=False,
        help_text='Cochez seulement quand le droit d’utiliser cette photo est confirmé',
    )
    class Meta:
        ordering = ['nom']
        verbose_name_plural = 'lieux'

    def __str__(self):
        return self.nom


class Pratique(models.Model):
    class Categorie(models.TextChoices):
        SALUTATIONS = 'salutations', 'Salutations'
        REPAS = 'repas', 'Repas'
        TENUE = 'tenue', 'Tenue'
        MARCHES = 'marches', 'Marchés'
        RESPECT = 'respect', 'Respect des aînés'
        SACRE = 'sacre', 'Lieux sacrés'

    titre = models.CharField(max_length=140)
    categorie = models.CharField(max_length=20, choices=Categorie.choices)
    a_faire = models.TextField(blank=True)
    a_eviter = models.TextField(blank=True)
    titre_en = models.CharField(max_length=140, blank=True)
    a_faire_en = models.TextField(blank=True)
    a_eviter_en = models.TextField(blank=True)
    region = models.ForeignKey(
        Region, null=True, blank=True, on_delete=models.SET_NULL, related_name='pratiques'
    )
    lieu = models.ForeignKey(
        Lieu, null=True, blank=True, on_delete=models.SET_NULL, related_name='pratiques'
    )
    valide = models.BooleanField(default=False, help_text='Vérifié avec une source locale')

    class Meta:
        verbose_name_plural = 'pratiques'

    def __str__(self):
        return self.titre


class Fete(models.Model):
    nom = models.CharField(max_length=120)
    peuple = models.CharField(max_length=80, blank=True)
    periode = models.CharField(max_length=120, blank=True)
    description = models.TextField(blank=True)
    nom_en = models.CharField(max_length=120, blank=True)
    periode_en = models.CharField(max_length=120, blank=True)
    description_en = models.TextField(blank=True)
    region = models.ForeignKey(
        Region, null=True, blank=True, on_delete=models.SET_NULL, related_name='fetes'
    )
    lieu = models.ForeignKey(
        Lieu, null=True, blank=True, on_delete=models.SET_NULL, related_name='fetes'
    )
    valide = models.BooleanField(default=False)

    class Meta:
        verbose_name_plural = 'fêtes'

    def __str__(self):
        return self.nom


class Expression(models.Model):
    class Langue(models.TextChoices):
        EWE = 'ewe', 'Éwé'
        KABYE = 'kabye', 'Kabyè'
        MINA = 'mina', 'Mina'

    langue = models.CharField(max_length=10, choices=Langue.choices)
    texte = models.CharField(max_length=200)
    traduction = models.CharField(max_length=200)
    traduction_en = models.CharField(max_length=200, blank=True)
    valide = models.BooleanField(default=False, help_text='Validé par un locuteur')

    def __str__(self):
        return f'{self.texte} ({self.get_langue_display()})'


class Plat(models.Model):
    nom = models.CharField(max_length=120)
    description = models.TextField(blank=True)
    description_en = models.TextField(blank=True)
    region = models.ForeignKey(
        Region, null=True, blank=True, on_delete=models.SET_NULL, related_name='plats'
    )

    class Meta:
        verbose_name_plural = 'plats'

    def __str__(self):
        return self.nom

class PointEntree(models.Model):
    class Type(models.TextChoices):
        AEROPORT = 'aeroport', 'Aéroport'
        FRONTIERE = 'frontiere', 'Frontière terrestre'
        PORT = 'port', 'Port'

    nom = models.CharField(max_length=120)
    slug = models.SlugField(unique=True)
    type = models.CharField(max_length=20, choices=Type.choices)
    message_bienvenue = models.TextField(blank=True)
    nom_en = models.CharField(max_length=120, blank=True)
    message_bienvenue_en = models.TextField(blank=True)
    pratiques = models.ManyToManyField(Pratique, blank=True, related_name='points_entree')
    expressions = models.ManyToManyField(Expression, blank=True, related_name='points_entree')
    lieux_proches = models.ManyToManyField(Lieu, blank=True, related_name='points_entree')

    class Meta:
        verbose_name = "point d’entrée"
        verbose_name_plural = "points d’entrée"

    def __str__(self):
        return self.nom

class Signalement(models.Model):
    class Statut(models.TextChoices):
        NOUVEAU = 'nouveau', 'Nouveau'
        EN_COURS = 'en_cours', 'En cours'
        TRAITE = 'traite', 'Traité'
        REJETE = 'rejete', 'Rejeté'

    page = models.CharField(max_length=300)
    message = models.TextField(max_length=2000)
    email = models.EmailField(blank=True)
    langue = models.CharField(
        max_length=2, choices=[('fr', 'Français'), ('en', 'English')], default='fr'
    )
    statut = models.CharField(max_length=20, choices=Statut.choices, default=Statut.NOUVEAU)
    note_interne = models.TextField(blank=True)
    cree_le = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-cree_le']
        verbose_name = 'signalement'
        verbose_name_plural = 'signalements'

    def __str__(self):
        return f'{self.page} ({self.get_statut_display()})'

    LICENCES_URLS = {
    'cc0': 'https://creativecommons.org/publicdomain/zero/1.0/',
    'cc-by-2.0': 'https://creativecommons.org/licenses/by/2.0/',
    'cc-by-3.0': 'https://creativecommons.org/licenses/by/3.0/',
    'cc-by-4.0': 'https://creativecommons.org/licenses/by/4.0/',
    'cc-by-sa-3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
    'cc-by-sa-4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
}



LICENCES_URLS = {
    'cc0': 'https://creativecommons.org/publicdomain/zero/1.0/',
    'cc-by-2.0': 'https://creativecommons.org/licenses/by/2.0/',
    'cc-by-3.0': 'https://creativecommons.org/licenses/by/3.0/',
    'cc-by-4.0': 'https://creativecommons.org/licenses/by/4.0/',
    'cc-by-sa-3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
    'cc-by-sa-4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
}

class PhotoQuerySet(models.QuerySet):
    def publiees(self):
        return self.filter(statut='verifiee').exclude(fichier='')


class Photo(models.Model):
    class Categorie(models.TextChoices):
        NATURE = 'nature', 'Nature'
        VILLE = 'ville', 'Ville'
        CULTUREL = 'culturel', 'Site culturel'
        MARCHE = 'marche', 'Marché'
        GASTRONOMIE = 'gastronomie', 'Gastronomie'
        FETE = 'fete', 'Fête et traditions'

    class Licence(models.TextChoices):
        CC0 = 'cc0', 'CC0 (domaine public)'
        DOMAINE_PUBLIC = 'pd', 'Domaine public'
        CC_BY_2 = 'cc-by-2.0', 'CC BY 2.0'
        CC_BY_3 = 'cc-by-3.0', 'CC BY 3.0'
        CC_BY_4 = 'cc-by-4.0', 'CC BY 4.0'
        CC_BY_SA_3 = 'cc-by-sa-3.0', 'CC BY-SA 3.0'
        CC_BY_SA_4 = 'cc-by-sa-4.0', 'CC BY-SA 4.0'
        PERSONNELLE = 'personnelle', 'Photo personnelle'
        AUTORISATION = 'autorisation', 'Autorisation écrite'

    class Statut(models.TextChoices):
        A_VERIFIER = 'a_verifier', 'À vérifier'
        VERIFIEE = 'verifiee', 'Vérifiée'
        REFUSEE = 'refusee', 'Refusée'

    lieu = models.ForeignKey(Lieu, on_delete=models.PROTECT, related_name='photos')
    categorie = models.CharField(max_length=20, choices=Categorie.choices, blank=True)
    titre = models.CharField(max_length=200)
    titre_en = models.CharField(max_length=200, blank=True)
    principale = models.BooleanField(default=False)
    ordre = models.PositiveSmallIntegerField(default=0)

    fichier = models.ImageField(upload_to='mediatheque/', blank=True)
    largeur = models.PositiveIntegerField(null=True, blank=True, editable=False)
    hauteur = models.PositiveIntegerField(null=True, blank=True, editable=False)
    texte_alternatif = models.CharField(max_length=250, blank=True)
    texte_alternatif_en = models.CharField(max_length=250, blank=True)

    auteur = models.CharField(max_length=200, blank=True)
    licence = models.CharField(max_length=20, choices=Licence.choices, blank=True)
    source_nom = models.CharField(max_length=100, blank=True)
    source_url = models.URLField(max_length=500, blank=True)
    date_prise_vue = models.DateField(null=True, blank=True)
    modifications = models.CharField(
        max_length=200, blank=True,
        help_text='Ex. : recadrée. À indiquer si le fichier a été modifié.',
    )

    statut = models.CharField(max_length=20, choices=Statut.choices, default=Statut.A_VERIFIER)
    notes_verification = models.TextField(blank=True)
    date_verification = models.DateField(null=True, blank=True)
    verifiee_par = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, blank=True,
        on_delete=models.SET_NULL, related_name='+', editable=False,
    )
    cree_le = models.DateTimeField(auto_now_add=True)

    objects = PhotoQuerySet.as_manager()

    class Meta:
        ordering = ['lieu__region__nom', 'lieu__nom', 'ordre', 'id']
        verbose_name = 'photo'
        verbose_name_plural = 'photos (médiathèque)'
        constraints = [
            models.UniqueConstraint(
                fields=['lieu'],
                condition=models.Q(principale=True),
                name='une_photo_principale_par_lieu',
            ),
        ]

    def __str__(self):
        return f'{self.titre} ({self.lieu})'

    @property
    def region(self):
        return self.lieu.region

    @property
    def licence_url(self):
        return LICENCES_URLS.get(self.licence, '')

    @property
    def licence_et_source(self):
        elements = [self.get_licence_display() if self.licence else '', self.source_nom]
        return ', '.join(e for e in elements if e)

    @property
    def credit(self):
        return ', '.join(e for e in [self.auteur, self.licence_et_source] if e)

    def clean(self):
        if self.statut == self.Statut.VERIFIEE:
            manquants = []
            if not self.fichier:
                manquants.append('le fichier image')
            if not self.auteur:
                manquants.append('l’auteur')
            if not self.licence:
                manquants.append('la licence')
            if self.licence and self.licence != self.Licence.PERSONNELLE and not self.source_url:
                manquants.append('l’adresse de la source')
            if not self.texte_alternatif:
                manquants.append('le texte alternatif')
            if manquants:
                raise ValidationError(
                    'Pour marquer cette photo comme vérifiée, renseignez : '
                    + ', '.join(manquants) + '.'
                )

    def save(self, *args, **kwargs):
        if not self.categorie and self.lieu_id:
            self.categorie = self.lieu.categorie
        if self.fichier and (not self.largeur or not self.hauteur):
            try:
                self.largeur = self.fichier.width
                self.hauteur = self.fichier.height
            except (OSError, ValueError):
                pass
        super().save(*args, **kwargs)