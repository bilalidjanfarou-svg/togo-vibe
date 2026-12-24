from rest_framework import serializers
from .models import (
    Region, Lieu, Pratique, Fete, Expression, Plat, PointEntree, Signalement, Photo,
)


class TraduitSerializer(serializers.ModelSerializer):
    """Remplace les champs par leur version anglaise quand l'adresse contient ?lang=en."""

    champs_traduits = ()

    def _anglais(self):
        request = self.context.get('request')
        return bool(request and request.query_params.get('lang') == 'en')

    def to_representation(self, instance):
        data = super().to_representation(instance)
        if self._anglais():
            for champ in self.champs_traduits:
                valeur = getattr(instance, f'{champ}_en', '')
                if valeur:
                    data[champ] = valeur
        return data


def photos_publiees(lieu):
    """Photos vérifiées d'un lieu, la principale d'abord (utilise le cache de prefetch)."""
    photos = [
        p for p in lieu.photos.all()
        if p.statut == Photo.Statut.VERIFIEE and p.fichier
    ]
    return sorted(photos, key=lambda p: (not p.principale, p.ordre, p.id))


class PhotoSerializer(TraduitSerializer):
    champs_traduits = ('titre', 'texte_alternatif')
    categorie_label = serializers.CharField(source='get_categorie_display', read_only=True)
    licence_label = serializers.CharField(source='get_licence_display', read_only=True)
    licence_url = serializers.CharField(read_only=True)
    credit = serializers.CharField(read_only=True)
    lieu_slug = serializers.CharField(source='lieu.slug', read_only=True)
    lieu_nom = serializers.CharField(source='lieu.nom', read_only=True)
    region_slug = serializers.CharField(source='lieu.region.slug', read_only=True)
    region_nom = serializers.CharField(source='lieu.region.nom', read_only=True)

    class Meta:
        model = Photo
        fields = [
            'id', 'titre', 'texte_alternatif', 'fichier', 'largeur', 'hauteur',
            'categorie', 'categorie_label', 'auteur', 'licence', 'licence_label',
            'licence_url', 'credit', 'source_nom', 'source_url', 'date_prise_vue',
            'modifications', 'principale', 'lieu_slug', 'lieu_nom',
            'region_slug', 'region_nom',
        ]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        if self._anglais():
            if instance.lieu.nom_en:
                data['lieu_nom'] = instance.lieu.nom_en
            if instance.lieu.region.nom_en:
                data['region_nom'] = instance.lieu.region.nom_en
        return data


class RegionSerializer(TraduitSerializer):
    champs_traduits = ('nom', 'description')

    class Meta:
        model = Region
        fields = '__all__'


class PratiqueSerializer(TraduitSerializer):
    champs_traduits = ('titre', 'a_faire', 'a_eviter')
    categorie_label = serializers.CharField(source='get_categorie_display', read_only=True)

    class Meta:
        model = Pratique
        fields = '__all__'


class FeteSerializer(TraduitSerializer):
    champs_traduits = ('nom', 'periode', 'description')

    class Meta:
        model = Fete
        fields = '__all__'


class LieuSerializer(TraduitSerializer):
    champs_traduits = ('nom', 'description_paysage', 'infos_pratiques')
    region_nom = serializers.CharField(source='region.nom', read_only=True)
    categorie_label = serializers.CharField(source='get_categorie_display', read_only=True)

    class Meta:
        model = Lieu
        fields = '__all__'

    def to_representation(self, instance):
        data = super().to_representation(instance)
        if self._anglais() and instance.region.nom_en:
            data['region_nom'] = instance.region.nom_en

        # Ancien champ photo : masqué tant que le droit n'est pas vérifié.
        if not instance.image_verifiee:
            data['image'] = None
            data['image_credit'] = ''
            data['image_licence'] = ''
            data['image_source_url'] = ''

        # Sinon, on utilise la photo principale vérifiée de la médiathèque.
        if not data.get('image'):
            photos = photos_publiees(instance)
            if photos:
                principale = photos[0]
                requete = self.context.get('request')
                adresse = principale.fichier.url
                data['image'] = requete.build_absolute_uri(adresse) if requete else adresse
                data['image_credit'] = principale.auteur
                data['image_licence'] = principale.licence_et_source
                data['image_source_url'] = principale.source_url
        return data


class LieuDetailSerializer(LieuSerializer):
    pratiques = PratiqueSerializer(many=True, read_only=True)
    fetes = FeteSerializer(many=True, read_only=True)
    photos = serializers.SerializerMethodField()

    def get_photos(self, instance):
        return PhotoSerializer(
            photos_publiees(instance), many=True, context=self.context
        ).data


class ExpressionSerializer(TraduitSerializer):
    champs_traduits = ('traduction',)
    langue_label = serializers.CharField(source='get_langue_display', read_only=True)

    class Meta:
        model = Expression
        fields = '__all__'


class PlatSerializer(TraduitSerializer):
    champs_traduits = ('description',)

    class Meta:
        model = Plat
        fields = '__all__'


class PointEntreeSerializer(TraduitSerializer):
    champs_traduits = ('nom', 'message_bienvenue')
    type_label = serializers.CharField(source='get_type_display', read_only=True)

    class Meta:
        model = PointEntree
        fields = ['id', 'nom', 'slug', 'type', 'type_label', 'message_bienvenue']


class PointEntreeDetailSerializer(PointEntreeSerializer):
    pratiques = PratiqueSerializer(many=True, read_only=True)
    expressions = ExpressionSerializer(many=True, read_only=True)
    lieux_proches = LieuSerializer(many=True, read_only=True)

    class Meta(PointEntreeSerializer.Meta):
        fields = PointEntreeSerializer.Meta.fields + [
            'pratiques', 'expressions', 'lieux_proches',
        ]


class SignalementCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Signalement
        fields = ['page', 'message', 'email', 'langue']

    def validate_page(self, value):
        if not value.startswith('/'):
            raise serializers.ValidationError('Adresse de page invalide.')
        return value

    def validate_message(self, value):
        value = value.strip()
        if len(value) < 10:
            raise serializers.ValidationError('Message trop court.')
        return value