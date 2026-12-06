from django.db import models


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