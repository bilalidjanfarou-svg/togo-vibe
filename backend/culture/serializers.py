from rest_framework import serializers
from .models import Region, Lieu, Pratique, Fete, Expression, Plat, PointEntree


class RegionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Region
        fields = '__all__'


class PratiqueSerializer(serializers.ModelSerializer):
    categorie_label = serializers.CharField(source='get_categorie_display', read_only=True)

    class Meta:
        model = Pratique
        fields = '__all__'


class FeteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Fete
        fields = '__all__'


class LieuSerializer(serializers.ModelSerializer):
    region_nom = serializers.CharField(source='region.nom', read_only=True)
    categorie_label = serializers.CharField(source='get_categorie_display', read_only=True)

    class Meta:
        model = Lieu
        fields = '__all__'


class LieuDetailSerializer(LieuSerializer):
    pratiques = PratiqueSerializer(many=True, read_only=True)
    fetes = FeteSerializer(many=True, read_only=True)


class ExpressionSerializer(serializers.ModelSerializer):
    langue_label = serializers.CharField(source='get_langue_display', read_only=True)

    class Meta:
        model = Expression
        fields = '__all__'


class PlatSerializer(serializers.ModelSerializer):
    class Meta:
        model = Plat
        fields = '__all__'

class PointEntreeSerializer(serializers.ModelSerializer):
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