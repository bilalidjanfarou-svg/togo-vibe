from rest_framework import serializers
from .models import Region, Lieu, Pratique, Fete, Expression, Plat, PointEntree, Signalement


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
        if not instance.image_verifiee:
            data['image'] = None
            data['image_credit'] = ''
            data['image_licence'] = ''
            data['image_source_url'] = ''
        return data


class LieuDetailSerializer(LieuSerializer):
    pratiques = PratiqueSerializer(many=True, read_only=True)
    fetes = FeteSerializer(many=True, read_only=True)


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