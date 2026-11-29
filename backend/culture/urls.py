from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register('regions', views.RegionViewSet)
router.register('lieux', views.LieuViewSet)
router.register('pratiques', views.PratiqueViewSet)
router.register('fetes', views.FeteViewSet)

urlpatterns = router.urls