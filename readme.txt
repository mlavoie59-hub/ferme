# Gestion de Commandes — PWA Material Violet

Application complète de gestion de commandes, produits et clients.
Optimisée pour Android, Windows et mode hors‑ligne.

## Fonctionnalités
- Dashboard dynamique (KPIs + graphiques)
- Gestion Produits / Clients / Commandes
- Exports Excel & PDF
- PWA installable (offline)
- Thème Material Violet
- Lazy loading des modules
- Ripple Material Design
- Responsive mobile

## Structure
Voir arborescence du ZIP.

## Installation
1. Déposer tous les fichiers sur un serveur (ou localhost)
2. Ouvrir index.html
3. Installer la PWA via Chrome/Edge
4. Profiter du mode hors‑ligne

## Production
Les fichiers minifiés sont dans /dist/
Les librairies offline sont dans /libs/

📘 README — Gestion de Commandes (PWA Material Violet)
Application professionnelle de gestion des commandes, produits et clients, développée en HTML / CSS / JavaScript, avec une interface Material Design Violet, un dashboard dynamique, et une PWA complète fonctionnant hors‑ligne.

🚀 Fonctionnalités principales
🧭 Interface & Navigation
Sidebar Material Design fixe (responsive)

Header dynamique avec icône + titre automatique

Navigation instantanée entre sections

Effet ripple Material sur tous les éléments interactifs

Mode sombre natif (persistant via localStorage)

📊 Dashboard
KPIs en temps réel :

Total commandes

Commandes du jour

Commandes en cours

Produits en rupture

Nombre de clients

Chiffre d’affaires estimé

Graphiques dynamiques (Chart.js) :

Commandes par jour

Stock des produits

📦 Produits
Ajout / modification / suppression

Stock dynamique (OK / Bas / Rupture)

Affichage en cartes Material

Image produit (URL)

Mise à jour instantanée

👥 Clients
Ajout / modification / suppression

Avatar automatique (initiales)

Cartes Material Design

Informations complètes : email, téléphone, adresse

🧾 Commandes
Création de commandes

Sélecteurs dynamiques (clients + produits)

Statuts : En cours / Livré / Annulé

Recherche intelligente

Liste en cartes Material

📤 Exports
Export Excel (XLSX)

Export PDF (jsPDF + AutoTable)

Fonctionne hors‑ligne grâce aux librairies embarquées

📱 PWA (Progressive Web App)
Installable sur Android, Windows, Chrome, Edge

Fonctionne hors‑ligne (cache complet)

Service Worker optimisé

Manifest complet

Icônes PWA 192px & 512px

🗂️ Structure du projet
Code
/
│ index.html
│ style.css
│ app.js
│ manifest.json
│ service-worker.js
│ README.md
│
├── modules/
│   dashboard.js
│   produits.js
│   clients.js
│   commandes.js
│   exports.js
│
├── dist/
│   index.min.html
│   style.min.css
│   app.min.js
│   dashboard.min.js
│   produits.min.js
│   clients.min.js
│   commandes.min.js
│   exports.min.js
│
├── libs/
│   chart.min.js
│   xlsx.full.min.js
│   jspdf.umd.min.js
│   jspdf.plugin.autotable.js
│
└── icons/
    icon-192.png
    icon-512.png
⚙️ Installation & Lancement
🔧 1. Déposer les fichiers
Place tous les fichiers sur :

un serveur web (Apache, Nginx…)

ou un simple serveur local (Live Server, http-server…)

🌐 2. Ouvrir l’application
Accède à :

Code
http://localhost:8080/index.html
ou simplement ouvre index.html dans ton navigateur.

📱 3. Installer la PWA
Sur Chrome / Edge :

Menu ⋮

Installer l’application

L’icône apparaîtra sur ton bureau / écran d’accueil

🔌 4. Mode hors‑ligne
Grâce au service worker :

l’app fonctionne même sans Internet

les modules, styles, libs et pages sont mis en cache

les exports Excel/PDF fonctionnent offline

🧩 Technologies utilisées
Technologie	Rôle
HTML5	Structure de l’application
CSS3 (Material Violet)	UI moderne, responsive
JavaScript ES Modules	Logique + modules dynamiques
Chart.js	Graphiques du dashboard
SheetJS (XLSX)	Export Excel
jsPDF + AutoTable	Export PDF
Service Worker	Cache offline
PWA Manifest	Installation Android/Windows
🔒 Stockage & Données
L’application utilise localStorage pour stocker :

produits

clients

commandes

préférences (mode sombre)

Aucune donnée n’est envoyée vers un serveur externe.

🛠️ Développement
Minification
Les fichiers minifiés sont générés dans /dist/ :

HTML

CSS

JS (modules + app.js)

Lazy Loading
Les modules sont chargés à la demande via import() :

améliore les performances

réduit le temps de chargement initial

Ripple Material
Effet ripple global appliqué automatiquement à :

boutons

cartes

liens

items produits/clients/commandes

📦 Build Production
La version production inclut :

fichiers minifiés

librairies embarquées

service worker optimisé

PWA complète

icônes 192px & 512px

🧪 Tests recommandés
Ajout / suppression / modification de produits

Ajout / suppression / modification de clients

Création de commandes

Vérification des KPIs

Export Excel / PDF

Installation PWA

Mode hors‑ligne (désactiver Wi‑Fi)

Responsive mobile

🧑‍💻 Auteur
Projet développé par Marcel, assisté par Copilot pour :

l’architecture

l’optimisation

la minification

la PWA

le design Material Violet

🎉 Conclusion
Tu disposes maintenant d’une application professionnelle, moderne, rapide, installable, et totalement fonctionnelle hors‑ligne.

Si tu veux, je peux aussi te générer :

un CHANGELOG.md

un LICENSE.md

un splashscreen PWA

un guide d’installation Android

un guide de déploiement (Netlify / GitHub Pages / OVH)