from rest_framework import serializers
from .models import Region, Lieu, Pratique, Fete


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