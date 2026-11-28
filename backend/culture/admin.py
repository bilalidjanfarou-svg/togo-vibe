from django.contrib import admin
from .models import Region, Lieu


@admin.register(Region)
class RegionAdmin(admin.ModelAdmin):
    list_display = ('nom', 'slug')
    prepopulated_fields = {'slug': ('nom',)}


@admin.register(Lieu)
class LieuAdmin(admin.ModelAdmin):
    list_display = ('nom', 'region', 'categorie')
    list_filter = ('region', 'categorie')
    search_fields = ('nom',)
    prepopulated_fields = {'slug': ('nom',)}