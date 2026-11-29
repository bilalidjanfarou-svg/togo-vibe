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