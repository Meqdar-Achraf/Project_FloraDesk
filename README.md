# FloraDesk — Gestion de Pépinière & Météo Agricole

## 1. Présentation du projet

FloraDesk application web developpée via HTML, TailWind et javascript (vanilla js)

FloraDesk permettant la centralisation de la gestion des inventaire des pépinières (Affichage, Modification; Suppression et Récuperation), la recherche et le filtrage des plantes disponible dans la pépinière, et de consulter la météo en tant réal.

## 2. Objectifs 
- Intégration, UI & Responsive : Concevoir une interface sémantique, accessible et adaptative (Mobile, Tablette Desktop).
- Logique JavaScript, DOM & CRUD : Manipuler le DOM dynamiquement, structurer les données sous forme d'un tableau d'objets, valider les formulaires par Regex et calculer des KPIs métier.
- Asynchronisme, Consommation d'API & Persistance : Charger les données JSON et consommer une API météo externe via fetch (async / await), tout en gérant proprement les états d'interface (chargement, vide, erreur). 
- Versioning & Gestion de Projet (Transverse) : Appliquer un workflow professionnel avec Git/GitHub, des commits conventionnels et un suivi Agile.

## 3. Fonctionnalités principales

### 3.1 Tableau de bord (overview)
#### Affichage en temps réel des indicateurs clés calculés dynamiquement 

- Nombre total de références (espèces en stock).
- Quantité globale d'unités en stock.
- Valeur financière totale de l'inventaire (en DH).


### 3.2 Widget Météo de la Ferme par Ville

- Sélection ou saisie d'une ville, pour récupérer la météo actuelle via une API publique gratuite sans clé API (Open-Meteo).
- Affichage de la température actuelle, de la vitesse du vent / précipitations et d'un conseil simple d'entretien (ex. : « Risque de pluie : réduire l'arrosage extérieur » ou « Forte chaleur : surveiller l'hydratation »).
- Gestion des états d'interface : indicateur de chargement (loader) et message d'erreur clair en cas d'échec réseau ou de ville introuvable.

### 3.3 Gestion de l'Inventaire (CRUD Complet)

- Chargement des données des  plantes depuis un fichier JSON (`plants.json`).
- Affichage : Grille responsive de cartes présentant les plantes en stock 
- Ajout de nouvelles plantes.
- Modification des données des plantes existantes avec mise à jour immédiate .
- Suppression des plantes après demande de confirmation préalable

### 3.3 Recherche, Filtrage & Tri

- barre de recherche contient les éléments de recherche, tri, et filtrage 
- rechreche des plantes par nom ou nom scientifique
- Filtrage par catégorie
- Tri multi-critères : par nom (A-Z / Z-A), par prix (croissant / décroissant) et par quantité en stock.
- Affichage d'un empty state adapté lorsque l'inventaire est vide ou qu'aucun résultat ne correspond à la recherche.

## 4. Technologies utilisées

### Technologie utilisé

- HTML5: Structure et la mise en forme de l'application.
- Css(TailWind): Mise en page, styling de page.
- JavaScript: logique métier, dynamisation de l'application.
- Git Gestion des versions.
- Git Pages: déployement de l'application.
- Open-Meteo API récupération des données météo.

## 5. Structure du projet

```text
Project_FloraDesk/
│
├── README.md
├── data
|   └── plants.json
├── js
|   ├── app.js
|   ├── analyses.js
|   └── menu.js
└── index.html
```

