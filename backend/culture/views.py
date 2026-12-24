from django.db.models import Prefetch
from rest_framework import generics, status, viewsets
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from .models import (
    Region, Lieu, Pratique, Fete, Expression, Plat, PointEntree, Signalement, Photo,
)
from .serializers import (
    RegionSerializer, LieuSerializer, LieuDetailSerializer,
    PratiqueSerializer, FeteSerializer, ExpressionSerializer, PlatSerializer,
    PointEntreeSerializer, PointEntreeDetailSerializer, SignalementCreateSerializer,
    PhotoSerializer, photos_publiees,
)


class RegionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Region.objects.all()
    serializer_class = RegionSerializer
    lookup_field = 'slug'


class LieuViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Lieu.objects.select_related('region').prefetch_related('photos')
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
        'pratiques', 'expressions', 'lieux_proches__region', 'lieux_proches__photos'
    )
    lookup_field = 'slug'
    filterset_fields = ['type']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return PointEntreeDetailSerializer
        return PointEntreeSerializer


class PhotoViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Photo.objects.publiees().select_related('lieu', 'lieu__region')
    serializer_class = PhotoSerializer
    filterset_fields = ['lieu__slug', 'lieu__region__slug', 'categorie', 'principale']
    search_fields = ['titre', 'lieu__nom', 'auteur']


class MediathequeView(APIView):
    """Les photos publiées, rangées par région, puis par destination."""

    def get(self, request):
        anglais = request.query_params.get('lang') == 'en'
        contexte = {'request': request}
        regions = Region.objects.prefetch_related(
            Prefetch('lieux', queryset=Lieu.objects.prefetch_related('photos'))
        )

        resultat = []
        for region in regions:
            destinations = []
            for lieu in region.lieux.all():
                photos = photos_publiees(lieu)
                if not photos:
                    continue
                destinations.append({
                    'slug': lieu.slug,
                    'nom': lieu.nom_en if anglais and lieu.nom_en else lieu.nom,
                    'categorie': lieu.categorie,
                    'photos': PhotoSerializer(photos, many=True, context=contexte).data,
                })
            if destinations:
                resultat.append({
                    'slug': region.slug,
                    'nom': region.nom_en if anglais and region.nom_en else region.nom,
                    'destinations': destinations,
                })
        return Response(resultat)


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