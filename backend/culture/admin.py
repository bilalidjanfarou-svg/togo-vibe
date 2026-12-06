from django.contrib import admin
from .models import Region, Lieu, Pratique, Fete, Expression, Plat, PointEntree, Signalement


@admin.register(Region)

class RegionAdmin(admin.ModelAdmin):
    list_display = ('nom', 'slug')
    prepopulated_fields = {'slug': ('nom',)}


@admin.register(Lieu)
class LieuAdmin(admin.ModelAdmin):
    list_display = ('nom', 'region', 'categorie', 'image_verifiee')
    list_filter = ('region', 'categorie', 'image_verifiee')
    search_fields = ('nom',)
    prepopulated_fields = {'slug': ('nom',)}
    fieldsets = (
        (None, {
            'fields': ('nom', 'slug', 'region', 'categorie', 'latitude', 'longitude'),
        }),
        ('Textes en français', {
            'fields': ('description_paysage', 'infos_pratiques'),
        }),
        ('Textes en anglais', {
            'fields': ('nom_en', 'description_paysage_en', 'infos_pratiques_en'),
        }),
        ('Photo', {
            'fields': (
                'image', 'image_credit', 'image_licence',
                'image_source_url', 'image_verifiee',
            ),
        }),
    )

@admin.register(Pratique)
class PratiqueAdmin(admin.ModelAdmin):
    list_display = ('titre', 'categorie', 'lieu', 'region', 'valide')
    list_filter = ('categorie', 'valide')
    search_fields = ('titre',)


@admin.register(Fete)
class FeteAdmin(admin.ModelAdmin):
    list_display = ('nom', 'peuple', 'periode', 'valide')
    list_filter = ('valide',)
    search_fields = ('nom', 'peuple')


@admin.register(Expression)
class ExpressionAdmin(admin.ModelAdmin):
    list_display = ('texte', 'traduction', 'langue', 'valide')
    list_filter = ('langue', 'valide')
    search_fields = ('texte', 'traduction')


@admin.register(Plat)
class PlatAdmin(admin.ModelAdmin):
    list_display = ('nom', 'region')
    list_filter = ('region',)
    search_fields = ('nom',)

@admin.register(PointEntree)
class PointEntreeAdmin(admin.ModelAdmin):
    list_display = ('nom', 'type')
    list_filter = ('type',)
    prepopulated_fields = {'slug': ('nom',)}
    filter_horizontal = ('pratiques', 'expressions', 'lieux_proches')

@admin.register(Signalement)
class SignalementAdmin(admin.ModelAdmin):
    list_display = ('cree_le', 'page', 'statut')
    list_filter = ('statut', 'langue')
    list_editable = ('statut',)
    search_fields = ('page', 'message')
    readonly_fields = ('cree_le',)