#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt
python manage.py collectstatic --no-input
python manage.py migrate --no-input

# Crée le compte administrateur (grâce aux variables DJANGO_SUPERUSER_*).
# Si le compte existe déjà, la commande échoue et on continue.
python manage.py createsuperuser --no-input || true

# Restaure le contenu seulement si RESTAURER_CONTENU=1 (à utiliser une seule fois).
if [ "${RESTAURER_CONTENU:-0}" = "1" ]; then
  python manage.py loaddata contenu
fi