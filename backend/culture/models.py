from django.db import models


class Region(models.Model):
    nom = models.CharField(max_length=80, unique=True)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)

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
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    image_url = models.URLField(blank=True)

    class Meta:
        ordering = ['nom']
        verbose_name_plural = 'lieux'

    def __str__(self):
        return self.nom