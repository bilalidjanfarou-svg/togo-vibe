from rest_framework import generics, status, viewsets
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from .models import Region, Lieu, Pratique, Fete, Expression, Plat, PointEntree, Signalement
from .serializers import (
    RegionSerializer, LieuSerializer, LieuDetailSerializer,
    PratiqueSerializer, FeteSerializer, ExpressionSerializer, PlatSerializer,
    PointEntreeSerializer, PointEntreeDetailSerializer, SignalementCreateSerializer,
)


class RegionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Region.objects.all()
    serializer_class = RegionSerializer
    lookup_field = 'slug'


class LieuViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Lieu.objects.select_related('region')
    lookup_field = 'slug'
    filterset_fields = ['region__slug', 'categorie']
    search_fields = ['nom', 'description_paysage']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return LieuDetailSerializer
        return LieuSerializer


class PratiqueViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pratique.objects.all()
    serializer_class = PratiqueSerializer
    filterset_fields = ['categorie', 'region__slug', 'lieu__slug']
    search_fields = ['titre', 'a_faire', 'a_eviter']


class FeteViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Fete.objects.all()
    serializer_class = FeteSerializer
    filterset_fields = ['region__slug', 'lieu__slug']
    search_fields = ['nom', 'peuple']


class ExpressionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Expression.objects.all()
    serializer_class = ExpressionSerializer
    filterset_fields = ['langue']
    search_fields = ['texte', 'traduction']


class PlatViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Plat.objects.all()
    serializer_class = PlatSerializer
    filterset_fields = ['region__slug']
    search_fields = ['nom']

class PointEntreeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PointEntree.objects.prefetch_related(
        'pratiques', 'expressions', 'lieux_proches__region'
    )
    lookup_field = 'slug'
    filterset_fields = ['type']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return PointEntreeDetailSerializer
        return PointEntreeSerializer
class SignalementCreateView(generics.CreateAPIView):
    queryset = Signalement.objects.none()
    serializer_class = SignalementCreateSerializer
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'signalement'

    def create(self, request, *args, **kwargs):
        # Champ piège : un humain ne le voit pas, un robot le remplit.
        if request.data.get('site_web'):
            return Response({'ok': True}, status=status.HTTP_201_CREATED)

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({'ok': True}, status=status.HTTP_201_CREATED)