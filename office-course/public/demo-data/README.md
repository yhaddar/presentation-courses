# Kit de démonstration – Formation Office

Toutes les données de ce dossier sont fictives et créées pour la formation. Les noms, adresses e-mail et numéros sont des données de démonstration.

## Scénario commun
Une petite entreprise marocaine fictive, Atlas Conseil, suit ses ventes et prépare son bilan mensuel. Une association fictive gère ses adhérents et ses activités.

## Excel – Analyse des ventes
Fichier : `ventes.csv` (séparateur point-virgule ; montants en DH).
1. Ouvrir Excel puis importer le CSV en choisissant le séparateur « ; ».
2. Ajouter une colonne `CA net DH` : Quantite × PrixUnitaireDH − RemiseDH.
3. Mettre les données sous forme de tableau, filtrer par ville et catégorie.
4. Créer un tableau croisé dynamique par mois et catégorie.
5. Créer un graphique des ventes par mois et calculer le panier moyen par commande.
6. Comparer les résultats avec les filtres et expliquer les conclusions.

## Access – Base relationnelle d'association
Importer les fichiers `adherents.csv`, `cotisations.csv`, `activites.csv` et `inscriptions.csv` comme tables distinctes.
- Clé primaire : Adherents.AdherentID ; Cotisations.PaiementID ; Activites.ActiviteID ; Inscriptions.InscriptionID.
- Relations : Adherents.AdherentID → Cotisations.AdherentID ; Adherents.AdherentID → Inscriptions.AdherentID ; Activites.ActiviteID → Inscriptions.ActiviteID.
- Activer l’intégrité référentielle après vérification des types et des valeurs.
- Créer une requête des adhérents sans cotisation 2027 réglée et une requête des inscriptions par activité.
- Créer un formulaire Adherents et un état des cotisations par année.
Note : Access est nécessaire pour créer le fichier .accdb ; les CSV servent de sources d'importation.

## Word – Rapport prêt à remettre
Utiliser les chiffres calculés dans Excel pour produire un rapport de 2 à 3 pages :
- Page de garde : Bilan commercial – Janvier 2027 – Atlas Conseil.
- Sommaire automatique, titres hiérarchisés et pagination.
- Tableau des ventes par catégorie et graphique exporté depuis Excel.
- Trois constats, deux recommandations et une conclusion.
- Enregistrer en DOCX puis exporter en PDF.

## PowerPoint – Présentation de direction
Créer 5 diapositives à partir du même jeu de ventes :
1. Titre : Bilan commercial – Janvier 2027.
2. KPI : chiffre d'affaires net, nombre de commandes, panier moyen.
3. Graphique de l'évolution mensuelle.
4. Top produits et répartition par catégorie.
5. Trois constats et deux recommandations.

## Fichiers
- `ventes.csv` : commandes de septembre 2026 à janvier 2027.
- `clients.csv` et `produits.csv` : référentiels Excel pour RECHERCHEX / jointures.
- `adherents.csv`, `cotisations.csv`, `activites.csv`, `inscriptions.csv` : tables relationnelles Access.
- Les montants sont en dirhams marocains. Les valeurs sont fictives.
