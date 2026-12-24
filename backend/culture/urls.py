from django.urls import path
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register('regions', views.RegionViewSet)
router.register('lieux', views.LieuViewSet)
router.register('pratiques', views.PratiqueViewSet)
router.register('fetes', views.FeteViewSet)
router.register('expressions', views.ExpressionViewSet)
router.register('plats', views.PlatViewSet)
router.register('points-entree', views.PointEntreeViewSet)
router.register('photos', views.PhotoViewSet)

urlpatterns = router.urls + [
    path('signalements/', views.SignalementCreateView.as_view()),
    path('mediatheque/', views.MediathequeView.as_view()),
]