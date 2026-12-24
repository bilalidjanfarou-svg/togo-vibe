from django.contrib import admin
from django.utils import timezone
from django.utils.html import format_html
from .models import (
    Region, Lieu, Pratique, Fete, Expression, Plat, PointEntree, Signalement, Photo,
)


class PhotoInline(admin.TabularInline):
    model = Photo
    extra = 0
    can_delete = False
    show_change_link = True
    fields = ('apercu', 'titre', 'categorie', 'principale', 'statut')
    readonly_fields = ('apercu', 'titre', 'categorie', 'principale', 'statut')

    def has_add_permission(self, request, obj=None):
        return False

    @admin.display(description='Aperçu')
    def apercu(self, obj):
        if obj.pk and obj.fichier:
            return format_html('<img src="{}" alt="" style="height:50px">', obj.fichier.url)
        return '—'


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
    inlines = [PhotoInline]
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
        ('Photo (ancien champ)', {
            'fields': (
                'image', 'image_credit', 'image_licence',
                'image_source_url', 'image_verifiee',
            ),
        }),
    )


@admin.register(Photo)
class PhotoAdmin(admin.ModelAdmin):
    list_display = (
        'apercu', 'titre', 'lieu', 'region_nom', 'categorie', 'licence', 'statut',
    )
    list_filter = ('statut', 'lieu__region', 'categorie', 'licence', 'principale')
    search_fields = ('titre', 'lieu__nom', 'auteur')
    list_select_related = ('lieu', 'lieu__region')
    autocomplete_fields = ('lieu',)
    readonly_fields = (
        'apercu', 'largeur', 'hauteur', 'date_verification', 'verifiee_par', 'cree_le',
    )
    fieldsets = (
        ('Destination', {
            'fields': ('lieu', 'categorie', 'titre', 'titre_en', 'principale', 'ordre'),
        }),
        ('Image', {
            'fields': (
                'fichier', 'apercu', 'largeur', 'hauteur',
                'texte_alternatif', 'texte_alternatif_en',
            ),
        }),
        ('Origine et licence', {
            'fields': (
                'auteur', 'licence', 'source_nom', 'source_url',
                'date_prise_vue', 'modifications',
            ),
        }),
        ('Vérification', {
            'fields': (
                'statut', 'notes_verification', 'date_verification', 'verifiee_par',
            ),
        }),
    )

    @admin.display(description='Aperçu')
    def apercu(self, obj):
        if obj.pk and obj.fichier:
            return format_html('<img src="{}" alt="" style="height:60px">', obj.fichier.url)
        return '—'

    @admin.display(description='Région', ordering='lieu__region__nom')
    def region_nom(self, obj):
        return obj.lieu.region.nom

    def save_model(self, request, obj, form, change):
        if obj.statut == Photo.Statut.VERIFIEE:
            if not obj.date_verification:
                obj.date_verification = timezone.localdate()
                obj.verifiee_par = request.user
        else:
            obj.date_verification = None
            obj.verifiee_par = None
        super().save_model(request, obj, form, change)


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