# Togo Vibe

Explorez le paysage et la culture du Togo. Chaque lieu visité vient avec les
pratiques et coutumes des Togolais, pour que le visiteur voyage en comprenant.

## Fonctionnalités

- **Carte interactive** des lieux (Leaflet / OpenStreetMap)
- **Fiches de lieux** avec paysage, pratiques locales et fêtes liées
- **Guide des usages** par catégorie (salutations, repas, tenue, marchés...)
- **Fêtes et langues** : calendrier et mini-lexique (éwé, kabyè, mina)
- **Mode « Je viens d'arriver »** : mini-guide de bienvenue selon le point d'entrée

## Stack

- **Backend** : Django, Django REST Framework, django-filter, SQLite (développement)
- **Frontend** : Next.js (App Router), Tailwind CSS, react-leaflet

## Structure

- `backend/` : API REST en lecture seule + admin Django
- `frontend/` : site Next.js

## Lancer le projet

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows : venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo
python manage.py createsuperuser
python manage.py runserver
```

API : http://127.0.0.1:8000/api/ · Admin : http://127.0.0.1:8000/admin/

### Frontend

```bash
cd frontend
npm install
```

Crée `frontend/.env.local` :

```
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Puis :

```bash
npm run dev
```

Site : http://localhost:3000

## Tests

```bash
cd backend
python manage.py test
```

## Contenu culturel

Le contenu (pratiques, fêtes, expressions) doit être vérifié avec des sources
locales. Chaque élément a un champ `valide` : tant qu'il n'est pas coché, le
site affiche « À valider ».