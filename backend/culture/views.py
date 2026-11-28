from rest_framework import viewsets
from .models import Region, Lieu
from .serializers import RegionSerializer, LieuSerializer


class RegionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Region.objects.all()
    serializer_class = RegionSerializer
    lookup_field = 'slug'


class LieuViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Lieu.objects.select_related('region')
    serializer_class = LieuSerializer
    lookup_field = 'slug'
    filterset_fields = ['region__slug', 'categorie']
    search_fields = ['nom', 'description_paysage']