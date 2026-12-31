export type Slide={kicker:string;title:string;body:string;bullets:string[];example:string;task:string;answer:string;notes:string;image?:string}
export type Lesson={id:string;title:string;duration:string;objective:string;slides:Slide[];image:string}
export type Module={id:string;title:string;subtitle:string;icon:string;image:string;lessons:Lesson[]}
type SessionSeed={id:string;title:string;duration:string;objective:string;context:string;concepts:string;workflow:string;example:string;lab:string;challenge:string;correction:string;deliverable:string;notes:string}
type ModuleSeed={id:string;title:string;subtitle:string;icon:string;image:string;lessons:SessionSeed[]}
const buildSlides=(s:SessionSeed,image:string):Slide[]=>[
{kicker:'00–10 MIN · OUVERTURE & PROBLÈME MÉTIER',title:'Pourquoi cette compétence est-elle utile ?',body:s.context+'\n\nQuestion de départ : quel problème concret cette séance doit-elle permettre de résoudre ? Présenter le résultat attendu avant de montrer l’outil.',bullets:['Faire décrire aux apprenants leur méthode actuelle','Identifier les difficultés et les erreurs possibles','Annoncer le livrable qui sera produit à la fin des 2 heures'],example:s.example,task:'Diagnostic oral : demander aux apprenants de proposer une première méthode, même imparfaite. Noter les hypothèses au tableau et y revenir à la fin.',answer:'La méthode correcte doit répondre au besoin métier, respecter le périmètre des données et produire un résultat vérifiable.',notes:'Ne pas commencer par une liste de boutons. Présenter une situation professionnelle crédible, faire émerger les prérequis et annoncer le résultat final.',image},
{kicker:'10–20 MIN · OBJECTIFS & PRÉREQUIS',title:'Ce que vous saurez faire à la fin',body:'Objectif opérationnel : '+s.objective+'\n\nPrésenter les critères de réussite et vérifier les prérequis nécessaires avant la démonstration.',bullets:['Comprendre le vocabulaire et les règles essentielles','Réaliser la procédure sans suivre mécaniquement les clics','Expliquer pourquoi chaque étape est nécessaire','Contrôler et présenter le résultat obtenu'],example:'Critère de réussite : un autre utilisateur doit pouvoir reprendre le livrable, comprendre les choix effectués et vérifier les résultats.',task:'Faire reformuler l’objectif par un apprenant et demander un exemple d’utilisation dans une entreprise.',answer:'L’apprenant doit pouvoir décrire le besoin, les étapes principales, le résultat attendu et au moins un contrôle qualité.',notes:'Écrire les objectifs sous forme de verbes observables : créer, calculer, filtrer, interroger, vérifier, présenter. Corriger les confusions de vocabulaire dès maintenant.',image},
{kicker:'20–35 MIN · COURS GUIDÉ 1',title:'Les fondations : comprendre avant d’exécuter',body:'Décomposer les notions suivantes : '+s.concepts+'\n\nPour chaque notion, donner une définition simple, montrer où elle intervient dans le travail et signaler une confusion fréquente.',bullets:['Définition et utilité de chaque notion','Quand l’utiliser et quand ne pas l’utiliser','Lien avec les autres notions de la séance','Vocabulaire professionnel à retenir'],example:s.example,task:'Mini-activité : demander aux apprenants de classer les notions en trois catégories : données d’entrée, opérations à réaliser et résultats à contrôler.',answer:'Les notions doivent être reliées au processus métier. Une définition seule ne suffit pas : l’apprenant doit pouvoir expliquer son utilité et donner un exemple.',notes:'Avancer par petites unités. Après chaque notion, poser une question de vérification et demander un contre-exemple. Ne pas lire les puces : illustrer chaque concept au tableau ou dans le logiciel.',image},
{kicker:'35–50 MIN · COURS GUIDÉ 2',title:'Règles, méthodes et pièges à éviter',body:'Approfondir les règles de travail et les dépendances entre les étapes. Insister sur les erreurs qui produisent un résultat apparemment correct mais faux.\n\nRègles de la séance : '+s.challenge,bullets:['Vérifier les entrées avant de commencer','Respecter l’ordre des opérations','Distinguer une erreur visible d’une erreur silencieuse','Conserver une trace des hypothèses et transformations'],example:'Faire volontairement une mauvaise manipulation ou introduire une donnée incorrecte, puis demander au groupe de prévoir les conséquences.',task:'Questionnement : quelle erreur serait la plus difficile à détecter ? Quel contrôle permettrait de la repérer avant de transmettre le travail ?',answer:'Un contrôle indépendant, un test sur un cas simple et une comparaison avec la source permettent de détecter une grande partie des erreurs silencieuses.',notes:'Utiliser une erreur volontaire comme support pédagogique. Faire expliquer la cause avant de montrer la correction. Relier chaque piège à une règle de prévention.',image},
{kicker:'50–65 MIN · DÉMONSTRATION COMMENTÉE',title:'Le formateur réalise un cas complet',body:s.workflow+'\n\nDémontrer la procédure de bout en bout en expliquant les décisions, les paramètres, les contrôles et les raisons de chaque choix.',bullets:['Étape 1 : préparer les données ou le document de départ','Étape 2 : réaliser l’opération principale lentement','Étape 3 : vérifier le résultat intermédiaire','Étape 4 : finaliser et enregistrer le livrable'],example:s.example,task:'Pendant la démonstration, les apprenants remplissent une fiche : action réalisée, raison, résultat attendu et contrôle effectué.',answer:'Le workflow doit être reproductible. Chaque étape doit avoir un résultat observable et un contrôle associé.',notes:'Projeter le logiciel à une taille lisible. Verbaliser les décisions plutôt que les clics. Faire une pause après chaque étape pour laisser le groupe prédire le résultat.',image},
{kicker:'65–70 MIN · PAUSE ACTIVE',title:'Pause et mémorisation',body:'Faire une pause de cinq minutes. Avant de reprendre, demander aux apprenants de noter les trois idées les plus importantes et la question qui reste floue.',bullets:['Relire les objectifs de la séance','Identifier une notion encore difficile','Préparer le fichier ou l’environnement de pratique'],example:'Chaque apprenant formule une phrase : « Pour réussir cette tâche, je dois d’abord… »',task:'Au retour, recueillir deux questions et clarifier les points bloquants avant le laboratoire.',answer:'Les questions doivent être résolues avant de lancer l’exercice autonome afin d’éviter que les erreurs de compréhension se propagent.',notes:'Respecter la pause. Ne pas ajouter de nouveau contenu pendant cette diapositive.',image},
{kicker:'70–90 MIN · ATELIER GUIDÉ',title:'Pratiquer avec le formateur',body:s.lab+'\n\nRéaliser l’exercice en deux temps : d’abord sur un petit échantillon, ensuite sur l’ensemble du cas. Le formateur accompagne sans faire le travail à la place des apprenants.',bullets:['Préparer le fichier et vérifier les entrées','Réaliser la première étape puis comparer les résultats','Continuer seulement lorsque le contrôle est correct','Enregistrer une version de travail identifiable'],example:s.example,task:'Atelier guidé : chaque apprenant réalise la tâche. Le formateur circule, observe les manipulations et demande à chacun d’expliquer une décision technique.',answer:s.correction,notes:'Afficher les consignes et les critères de validation. Prévoir un arrêt collectif à mi-parcours. Repérer les difficultés communes et refaire une micro-démonstration si nécessaire.',image},
{kicker:'90–105 MIN · EXERCICE AUTONOME',title:'Résoudre un nouveau cas sans assistance',body:s.challenge+'\n\nLes apprenants doivent transférer la méthode à un cas légèrement différent et justifier leurs choix.',bullets:['Travailler individuellement ou en binôme selon la difficulté','Utiliser les notes et la documentation autorisée','Tester au moins un cas limite','Préparer une explication courte du résultat'],example:'Varier une donnée, un filtre, un paramètre ou une contrainte pour vérifier que l’apprenant comprend la méthode et ne la reproduit pas par cœur.',task:s.challenge,answer:s.correction,notes:'Ne pas donner immédiatement la solution. Poser des questions de diagnostic : quelle donnée est incorrecte ? quelle règle s’applique ? quel résultat devrait-on obtenir ?',image},
{kicker:'105–115 MIN · CORRECTION & QUALITÉ',title:'Corriger, comparer et comprendre',body:s.correction+'\n\nComparer plusieurs démarches possibles et expliquer pourquoi la solution retenue est fiable. Distinguer une erreur de procédure d’une erreur de raisonnement.',bullets:['Comparer le résultat avec les critères annoncés','Vérifier les cas limites et les valeurs inhabituelles','Expliquer les écarts et corriger la cause','Contrôler le livrable avant sa diffusion'],example:'Demander à un apprenant de présenter une erreur rencontrée, son diagnostic et le contrôle qui lui a permis de la corriger.',task:'Contrôle qualité croisé : échanger les livrables entre binômes et appliquer une checklist de vérification.',answer:s.correction,notes:'Corriger le raisonnement avant la syntaxe ou la mise en forme. Valoriser les méthodes de contrôle et faire expliciter les causes des erreurs.',image},
{kicker:'115–120 MIN · SYNTHÈSE & ÉVALUATION',title:'Ce qu’il faut retenir et réutiliser',body:s.deliverable+'\n\nTerminer par une synthèse des acquis, une vérification rapide et une consigne de réinvestissement.',bullets:['Citer les trois acquis essentiels','Présenter le livrable et un contrôle qualité','Répondre à une question de sortie','Annoncer le travail de préparation ou de révision'],example:'Question de sortie : quelle est la première chose que vous vérifierez la prochaine fois que vous réaliserez cette tâche ?',task:'Ticket de sortie : chaque apprenant écrit une compétence acquise, une difficulté restante et un cas professionnel où il utilisera la méthode.',answer:'L’apprenant doit être capable de décrire la méthode, de produire le livrable attendu et d’expliquer comment il en vérifie la fiabilité.',notes:'Conclure à l’heure. Collecter les tickets de sortie pour ajuster la séance suivante. Le devoir éventuel doit prolonger le cas pratique, pas introduire un nouveau chapitre.',image}
]
export const dataAnalysisModules:Module[]=[
  {
    "id": "excel",
    "title": "Excel pour l’analyse",
    "subtitle": "Préparer, calculer et analyser les ventes",
    "icon": "X",
    "image": "/illustrations/excel.svg",
    "lessons": [
      {
        "id": "da01",
        "title": "Excel 1 — Découvrir l’environnement et organiser les données",
        "duration": "120 min · Séance 1",
        "objective": "Partir de zéro : comprendre l’interface Excel, créer un classeur propre et saisir des données structurées.",
        "context": "Vous recevez un fichier de suivi commercial et devez le transformer en classeur fiable, compréhensible et facile à partager.",
        "concepts": "Classeur = fichier ; feuille = onglet ; cellule = intersection ligne/colonne ; plage = groupe de cellules. La barre de formule affiche la valeur ou la formule. Distinguer texte, nombre, vraie date et booléen. Le format change l’affichage, pas toujours la donnée stockée. Une table fiable possède un en-tête unique, une ligne par observation et aucune cellule fusionnée. Le grain de ce dataset est une ligne d’article de facture. Le tri réorganise les lignes ; le filtre masque temporairement. La validation restreint les valeurs autorisées. XLSX conserve feuilles et formules ; CSV conserve des valeurs dans un format texte et une seule table.",
        "workflow": "1. Créer Suivi_Ventes_v01.xlsx et les feuilles Lisez-moi, Données, Dictionnaire. 2. Saisir Date, Facture, Client, Produit, Quantité, Prix unitaire et Pays. 3. Contrôler les types et appliquer date, entier et devise. 4. Convertir la plage en tableau Ctrl+T et le nommer Ventes. 5. Figer la ligne supérieure, ajuster les colonnes et activer les filtres. 6. Ajouter une validation de liste pour Statut. 7. Trier par date, filtrer un pays et rechercher un client. 8. Enregistrer en XLSX puis exporter une vue PDF.",
        "example": "Dans une table Ventes, une ligne = une ligne d’article vendue. Colonnes : Date, Facture, Client, Produit, Quantité, Prix unitaire, Pays. Une date doit être une vraie date Excel, pas un texte qui lui ressemble.",
        "lab": "Créer 20 transactions fictives où chaque ligne représente un article de facture. Ajouter le dictionnaire des colonnes avec type, unité et définition. Formater les colonnes, créer une liste déroulante de statut, filtrer un pays, retrouver une transaction par client/date et vérifier trois lignes à la main. Produire XLSX et PDF.",
        "challenge": "Une cellule affiche 45292 au lieu d’une date ; le filtre ne couvre pas les dernières lignes ; le CSV perd les couleurs et les feuilles ; une date texte se trie mal. Expliquer la différence entre valeur, type, format et plage de tableau.",
        "correction": "45292 peut être un numéro de série de date Excel : vérifier la valeur puis appliquer le format date. Convertir toute la plage en tableau étend filtres et formules. CSV ne conserve ni mise en forme ni feuilles multiples. Convertir les dates texte en vraies dates avant le tri.",
        "deliverable": "Classeur avec trois onglets, tableau structuré de 20 lignes, dictionnaire, validation, filtres et export PDF contrôlé.",
        "notes": "Commencer par une démonstration lente de l’interface. Faire manipuler chaque apprenant : sélectionner une cellule, modifier une valeur, créer une feuille, enregistrer et retrouver le fichier.",
        "image": "/illustrations/excel-foundations.svg"
      },
      {
        "id": "da02",
        "title": "Excel 2 — Formules, références et calculs",
        "duration": "120 min · Séance 2",
        "objective": "Écrire, recopier et vérifier des formules sans erreurs, des calculs simples aux références mixtes.",
        "context": "Le responsable veut calculer le chiffre d’affaires, les remises, la TVA et les commissions à partir d’un tableau de transactions.",
        "concepts": "Une formule commence par =. Les parenthèses rendent la priorité des opérations explicite. A1 est relative, $A$1 absolue, A$1 fixe la ligne et $A1 fixe la colonne ; F4 fait défiler ces états. SOMME additionne ; MOYENNE calcule une moyenne ; NB compte les nombres ; NBVAL compte les cellules non vides. #DIV/0! indique une division par zéro ; #NOM? un nom inconnu ; #VALEUR! un type incompatible ; #### peut indiquer une colonne trop étroite. Toujours contrôler une formule avec un calcul indépendant.",
        "workflow": "1. Créer une zone Paramètres avec TVA et commission. 2. Calculer Montant HT = Quantité × Prix unitaire. 3. Calculer remise, TVA et TTC. 4. Verrouiller les cellules des taux avec $. 5. Recopier sur 30 lignes et vérifier la dernière formule. 6. Calculer totaux et moyennes. 7. Comparer trois lignes à un calcul manuel. 8. Tester quantité nulle, prix vide et taux modifié.",
        "example": "Si le taux de TVA est en B1, la formule recopiable est =E2*F2*(1+$B$1). Les dollars bloquent la référence au taux quand la formule est copiée vers le bas.",
        "lab": "Construire une facturation de 30 lignes : montant HT, remise, TVA, TTC et commission. Les taux doivent être paramétrables dans une zone dédiée. Ajouter un contrôle indépendant du total et expliquer trois formules, leurs références et leurs résultats.",
        "challenge": "La formule fonctionne sur la première ligne mais utilise un autre taux après recopie ; NB ne compte pas les cellules texte ; #### apparaît dans une date. Diagnostiquer les références, la fonction de comptage et le format/largeur.",
        "correction": "Utiliser une référence absolue pour les paramètres, par exemple =E2*F2*(1+$B$1). NB compte les valeurs numériques, NBVAL les cellules non vides. Élargir la colonne et vérifier le format. Réconcilier le total avec un calcul indépendant.",
        "deliverable": "Classeur de facturation avec zone Paramètres, formules recopiables, contrôles indépendants et dictionnaire des calculs.",
        "notes": "Ne pas donner la formule toute faite immédiatement. Faire prédire comment A1 évolue après recopie et utiliser F4 pour montrer les quatre états de référence.",
        "image": "/illustrations/excel-formulas.svg"
      },
      {
        "id": "da03",
        "title": "Excel 3 — Fonctions conditionnelles, texte, dates et recherches",
        "duration": "120 min · Séance 3",
        "objective": "Utiliser les fonctions indispensables pour répondre à des questions métier et automatiser les contrôles.",
        "context": "Une équipe commerciale doit classer les commandes, calculer des indicateurs par région et retrouver les informations d’un produit.",
        "concepts": "SI renvoie une valeur selon une condition ; ET exige toutes les conditions et OU au moins une. SI.CONDITIONS gère plusieurs catégories. SOMME.SI.ENS et NB.SI.ENS agrègent selon plusieurs critères et nécessitent des plages alignées. RECHERCHEX associe une clé à une valeur ; choisir la correspondance exacte. SIERREUR ne doit pas masquer une anomalie. SUPPRESPACE nettoie les espaces ; GAUCHE/DROITE/STXT extraient du texte ; NBCAR compte les caractères. DATE, ANNEE, MOIS, FIN.MOIS et NB.JOURS.OUVRES servent aux périodes. NB et NBVAL ne comptent pas la même chose.",
        "workflow": "1. Créer une alerte avec SI. 2. Combiner ET pour détecter une commande en retard et non livrée. 3. Calculer le CA par pays/année avec SOMME.SI.ENS. 4. Compter les commandes par vendeur avec NB.SI.ENS. 5. Retrouver une catégorie avec RECHERCHEX en exact. 6. Nettoyer les codes avec SUPPRESPACE. 7. Extraire année et mois. 8. Tester code absent, espace final et date vide.",
        "example": "=SOMME.SI.ENS(TableauVentes[Montant];TableauVentes[Pays];A2;TableauVentes[Année];B2) additionne le montant pour un pays et une année. RECHERCHEX recherche un code et renvoie sa catégorie.",
        "lab": "Créer une feuille KPI depuis une table de commandes et une table Produits. Afficher CA par région, commandes en retard, moyenne par vendeur, catégorie produit et résultats par année/mois. Tester correspondance trouvée, code absent, espace superflu, date vide et commande annulée.",
        "challenge": "Un code produit contient un espace final ; RECHERCHEX renvoie #N/A ; une date est du texte ; SOMME.SI.ENS utilise des plages de tailles différentes. Identifier qualité de clé, type et alignement.",
        "correction": "Nettoyer les clés et harmoniser les types ; prévoir un résultat explicite pour une référence absente ; utiliser des bornes de dates cohérentes ; aligner toutes les plages. Ne pas remplacer toute erreur par zéro sans en comprendre la cause.",
        "deliverable": "Classeur de reporting avec au moins 12 fonctions, formules commentées, jeux de tests et synthèse KPI par région.",
        "notes": "Construire les formules étape par étape. Faire lire la formule à voix haute comme une phrase et comparer résultat attendu/résultat réel.",
        "image": "/illustrations/excel-functions.svg"
      },
      {
        "id": "da04",
        "title": "Excel 4 — Nettoyage, analyse, tableaux croisés et dashboard",
        "duration": "120 min · Séance 4",
        "objective": "Passer d’un fichier brut à une analyse claire, interactive et actualisable.",
        "context": "La direction souhaite comprendre les tendances de vente, comparer les produits et suivre les indicateurs sans refaire les calculs chaque semaine.",
        "concepts": "Distinguer doublon technique et répétition métier légitime ; documenter les valeurs manquantes. Le TCD agrège selon les dimensions placées en lignes, colonnes, valeurs et filtres. Somme, nombre, moyenne et décompte distinct répondent à des questions différentes. Grouper les dates par mois/année. Les segments et chronologies filtrent les rapports connectés. Un KPI doit avoir nom, formule, périmètre, unité et période. Power Query mémorise les étapes d’import et de transformation pour les rejouer à l’actualisation.",
        "workflow": "1. Conserver la source brute. 2. Profiler vides, doublons, types et valeurs extrêmes. 3. Définir les règles pour retours et annulations. 4. Nettoyer et compter les lignes exclues. 5. Créer un TCD CA par mois et produit. 6. Ajouter segment pays et chronologie. 7. Construire CA, factures distinctes et panier moyen. 8. Ajouter tendance et top produits. 9. Ajouter une ligne à la source, actualiser et rapprocher les totaux.",
        "example": "Le nombre de lignes n’est pas le nombre de factures : utiliser un décompte distinct si disponible ou une méthode adaptée. Un dashboard affiche toujours période, unité, source et définition des KPI.",
        "lab": "Créer un dashboard avec CA, factures distinctes, panier moyen, évolution mensuelle et top 10 produits. Ajouter filtres pays/année. Livrer aussi un journal de nettoyage indiquant la règle appliquée, le nombre de lignes concernées et la justification métier.",
        "challenge": "Deux lignes de même facture peuvent être deux produits différents ; une quantité négative peut être un retour ; un doublon exact peut être une erreur d’import. Définir une clé métier avant toute suppression et expliquer l’effet sur le CA.",
        "correction": "Ne supprimer que les doublons confirmés par une règle métier. Traiter les retours selon une définition KPI documentée. Connecter les segments aux bons TCD. Afficher période, devise, source et définition des KPI. Réconcilier les chiffres avec la source brute.",
        "deliverable": "Projet Excel : source conservée, journal de nettoyage, table préparée, TCD, segments, dashboard interactif et note de trois constats.",
        "notes": "Faire commencer par une question métier, pas par le graphique. Évaluer la fiabilité des chiffres avant le design. Terminer par une présentation orale courte du dashboard.",
        "image": "/illustrations/excel-dashboard.svg"
      }
    ]
  },
  {
    "id": "sheets",
    "title": "Google Sheets",
    "subtitle": "Collaboration et analyse partagée",
    "icon": "G",
    "image": "/illustrations/sheets.svg",
    "lessons": [
      {
        "id": "da03",
        "title": "Google Sheets : analyse collaborative et fonctions dynamiques",
        "duration": "120 min · Séance 1",
        "objective": "Créer un reporting partagé qui se met à jour sans multiplier les copies.",
        "context": "Une équipe suit des indicateurs sociaux marocains et doit partager une synthèse avec plusieurs contributeurs.",
        "concepts": "Import XLSX/CSV ; paramètres régionaux ; FILTER ; SORT ; UNIQUE ; QUERY ; IMPORTRANGE ; protections ; validation ; commentaires et historique.",
        "workflow": "Importer un fichier officiel depuis data.gov.ma après vérification de la ressource exacte, de la période, de l’unité et de la licence. Utiliser QUERY pour grouper par région ou indicateur.",
        "example": "Créer une feuille Source protégée, une feuille Analyse alimentée par QUERY et une feuille Synthèse avec filtres et graphiques.",
        "lab": "À partir d’un fichier officiel, créez une vue filtrée par région et une synthèse annuelle. Configurez les droits lecteur, commentateur et éditeur.",
        "challenge": "Ne jamais écraser la source ; documenter les unités ; vérifier les paramètres de séparateur décimal et la locale ; limiter IMPORTRANGE aux fichiers autorisés.",
        "correction": "Les totaux sont rapprochés de la source ; les plages calculées sont protégées ; chaque collaborateur dispose uniquement du droit nécessaire.",
        "deliverable": "Livrer un Google Sheets avec onglets Source, Préparation, Analyse, Dashboard et un court guide de collaboration.",
        "notes": "Insister sur la gouvernance : partage restreint, pas de données personnelles, historique et source officielle citée."
      }
    ]
  },
  {
    "id": "sql",
    "title": "SQL & bases de données",
    "subtitle": "Interroger, joindre et analyser des données relationnelles",
    "icon": "SQL",
    "image": "/illustrations/sql.svg",
    "lessons": [
      {
        "id": "da04",
        "title": "SQL : modèle relationnel et requêtes fondamentales",
        "duration": "120 min · Séance 1",
        "objective": "Comprendre le schéma relationnel et extraire des lignes avec précision.",
        "context": "L’analyste doit répondre à des questions de ventes à partir de tables séparées sans exporter toute la base.",
        "concepts": "Tables et colonnes ; types ; clés primaires/étrangères ; cardinalité ; SELECT ; WHERE ; ORDER BY ; DISTINCT ; NULL ; LIMIT.",
        "workflow": "SELECT InvoiceNo, StockCode, Quantity, UnitPrice FROM retail WHERE Quantity > 0 AND UnitPrice > 0 ORDER BY InvoiceDate DESC;",
        "example": "Lire le schéma, sélectionner les colonnes utiles, filtrer une période, gérer NULL et vérifier le nombre de lignes retournées.",
        "lab": "Écrivez cinq requêtes : ventes positives, factures annulées, clients manquants, pays distincts et ventes sur une période.",
        "challenge": "NULL se teste avec IS NULL, pas = NULL. Les dates utilisent des bornes cohérentes ; les conditions métier sont explicites et les colonnes minimales.",
        "correction": "Présenter la requête et expliquer chaque clause. Vérifier le résultat avec un filtre équivalent dans Excel.",
        "deliverable": "Livrer un fichier SQL commenté contenant les cinq requêtes et une interprétation de chacune.",
        "notes": "Faire prédire le résultat avant exécution. Montrer comment une condition WHERE mal placée change le résultat."
      },
      {
        "id": "da05",
        "title": "SQL : jointures, agrégations et analyses métier",
        "duration": "120 min · Séance 2",
        "objective": "Combiner plusieurs tables sans dupliquer les mesures et produire des agrégats fiables.",
        "context": "La direction veut le chiffre d’affaires mensuel par pays et les meilleurs clients, tout en conservant les entités sans transaction.",
        "concepts": "INNER/LEFT JOIN ; GROUP BY ; HAVING ; CASE ; CTE ; sous-requêtes ; COUNT DISTINCT ; fonctions de fenêtre ; grain après jointure.",
        "workflow": "WITH lignes AS (SELECT InvoiceNo, Country, InvoiceDate, Quantity*UnitPrice AS revenue FROM retail WHERE Quantity>0 AND UnitPrice>0) SELECT Country, SUM(revenue) AS revenue FROM lignes GROUP BY Country ORDER BY revenue DESC;",
        "example": "Définir le grain attendu, joindre les dimensions, agréger, comparer COUNT(*) à COUNT(DISTINCT InvoiceNo), puis utiliser ROW_NUMBER pour classer.",
        "lab": "Produisez une synthèse mensuelle par pays, le top 10 clients et la liste des clients sans commande dans un modèle relationnel fourni.",
        "challenge": "Une jointure 1-à-plusieurs peut multiplier les lignes ; agréger avant ou après selon le grain visé. Traiter les NULL et vérifier les cardinalités.",
        "correction": "Les totaux sont réconciliés avant/après jointure ; les classements gèrent les égalités ; la requête est lisible via CTE et alias explicites.",
        "deliverable": "Livrer un script SQL structuré avec trois analyses, contrôles de cardinalité et commentaire métier.",
        "notes": "Construire un exemple de fan-out au tableau. Demander de prédire le nombre de lignes avant de lancer la jointure."
      }
    ]
  },
  {
    "id": "python",
    "title": "Python pour la Data Analysis",
    "subtitle": "Automatiser la préparation et l’exploration des données",
    "icon": "Py",
    "image": "/illustrations/python.svg",
    "lessons": [
      {
        "id": "da06",
        "title": "Python : environnement, syntaxe et notebooks",
        "duration": "120 min · Séance 1",
        "objective": "Installer un environnement reproductible et écrire des scripts simples pour l’analyse.",
        "context": "L’analyste doit automatiser une préparation répétitive et garder une trace de son raisonnement.",
        "concepts": "Python ; variables et types ; listes/dictionnaires ; conditions ; boucles ; fonctions ; imports ; venv ; Jupyter ; chemins relatifs ; CSV/Excel.",
        "workflow": "Créer un environnement virtuel, importer pandas, charger un CSV avec read_csv et inspecter head(), info() et shape.",
        "example": "Construire un notebook avec sections Objectif, Source, Chargement, Contrôles et Résultats. Écrire une fonction qui calcule le montant de ligne.",
        "lab": "Écrivez un script qui charge un fichier de transactions, affiche ses dimensions et produit un rapport de qualité simple.",
        "challenge": "Le chemin du fichier est relatif au projet ; les dépendances sont consignées ; le notebook s’exécute de haut en bas sans variables cachées.",
        "correction": "Exécuter le notebook après redémarrage du kernel et vérifier que toutes les cellules fonctionnent dans l’ordre.",
        "deliverable": "Livrer un dossier projet avec requirements.txt, notebook et rapport de profilage.",
        "notes": "Ne pas enseigner Python comme une liste de commandes : relier chaque notion à un besoin analytique."
      },
      {
        "id": "da07",
        "title": "Python 2 — Pandas, nettoyage, analyse exploratoire et visualisation",
        "duration": "120 min · Séance 2",
        "objective": "Préparer un dataset de manière reproductible, explorer ses tendances et communiquer des constats vérifiables.",
        "context": "Le fichier de ventes contient des dates, valeurs manquantes, quantités négatives et descriptions incohérentes.",
        "concepts": "DataFrame/Series ; dtypes ; isna ; duplicated ; astype ; to_datetime ; loc/query ; assign ; groupby ; merge ; statistiques descriptives ; quantiles ; valeurs extrêmes ; Matplotlib ; histogramme ; boxplot ; bar chart ; série temporelle ; corrélation et limites d’interprétation.",
        "workflow": "Profiler le dataset ; typer les colonnes ; documenter les valeurs manquantes ; traiter les doublons selon une clé métier ; créer les colonnes dérivées ; agréger avec groupby ; tracer revenu mensuel et top pays ; commenter les limites.",
        "example": "Avant nettoyage, compter les lignes et les valeurs manquantes. Après chaque transformation, comparer les volumes et les totaux. Une corrélation ne prouve pas une causalité.",
        "lab": "Construire un notebook qui charge les ventes, nettoie les dates et catégories, calcule le revenu mensuel, produit trois graphiques et exporte un fichier propre.",
        "challenge": "Ne pas supprimer automatiquement les doublons ; conserver les exclusions dans un rapport ; préciser période, devise, périmètre et biais d’un historique ancien.",
        "correction": "Le pipeline s’exécute du haut vers le bas après redémarrage du kernel ; chaque règle est justifiée ; les graphiques ont titre, axes, unités et source.",
        "deliverable": "Notebook reproductible, CSV préparé, trois visualisations et synthèse d’une page avec trois constats et deux limites.",
        "notes": "Montrer une erreur de type silencieuse et faire diagnostiquer son impact sur les agrégations."
      }
    ]
  },
  {
    "id": "powerbi",
    "title": "Power BI & Business Intelligence",
    "subtitle": "Modéliser, calculer et raconter les données",
    "icon": "BI",
    "image": "/illustrations/powerbi.svg",
    "lessons": [
      {
        "id": "da09",
        "title": "Power BI : connexion et préparation avec Power Query",
        "duration": "120 min · Séance 1",
        "objective": "Importer des sources hétérogènes et construire une préparation réactualisable.",
        "context": "Un rapport combine les transactions UCI et un fichier d’indicateurs publics du Maroc, sans mélanger leurs périmètres.",
        "concepts": "Connecteurs ; étapes appliquées ; types ; profils de colonnes ; fusion/ajout ; pivot/dépivot ; paramètres ; erreurs ; actualisation.",
        "workflow": "Importer CSV Online Retail, régler encodage et séparateur, typer les dates et nombres, puis combiner des fichiers mensuels de structure identique.",
        "example": "Créer des requêtes de staging, renommer clairement les étapes, traiter les erreurs et contrôler les lignes chargées.",
        "lab": "Importez une source de ventes et une table de correspondance pays ; préparez-les sans modifier les fichiers bruts.",
        "challenge": "Ne pas fusionner des indicateurs marocains avec des ventes UK comme s’ils partageaient une même unité ou granularité. Documenter chaque source.",
        "correction": "Les étapes sont nommées, les types explicites, les erreurs comptées et l’actualisation reproduit le même résultat.",
        "deliverable": "Livrer un PBIX avec requêtes organisées, source citée et page de contrôle qualité.",
        "notes": "Faire visualiser l’effet d’un type incorrect sur un total et montrer la liste des étapes appliquées."
      },
      {
        "id": "da10",
        "title": "Modèle en étoile et relations analytiques",
        "duration": "120 min · Séance 2",
        "objective": "Concevoir un modèle clair qui évite les ambiguïtés de filtre et les doubles comptes.",
        "context": "Le rapport doit analyser ventes par date, produit, client et pays sans relations ambiguës.",
        "concepts": "Tables de faits/dimensions ; grain ; clés ; cardinalité ; relations 1-* ; sens de filtre ; table calendrier ; hiérarchies ; schéma en étoile.",
        "workflow": "FactSales au grain ligne de facture, DimDate, DimProduct, DimCustomer et DimCountry ; relier les dimensions à la table de faits.",
        "example": "Créer les dimensions, vérifier l’unicité des clés, créer les relations, masquer les colonnes techniques et tester les filtres.",
        "lab": "Modélisez le dataset de ventes en étoile et prouvez que les totaux restent stables lorsqu’on filtre par dimension.",
        "challenge": "Une dimension doit avoir une clé unique ; éviter many-to-many non justifié ; une table calendrier continue est nécessaire aux calculs temporels.",
        "correction": "Les totaux du modèle correspondent à la source et les filtres traversent les relations attendues uniquement.",
        "deliverable": "Livrer un modèle en étoile documenté avec dictionnaire de données et tests de réconciliation.",
        "notes": "Dessiner le modèle avant Power BI. Faire prédire le comportement des filtres."
      },
      {
        "id": "da11",
        "title": "Power BI 3 — DAX, dashboard et projet décisionnel",
        "duration": "120 min · Séance 3",
        "objective": "Créer des mesures fiables, concevoir un rapport interactif et défendre des recommandations fondées sur les données.",
        "context": "Les décideurs veulent comparer chiffre d’affaires, nombre de factures, panier moyen et évolution temporelle.",
        "concepts": "Mesure vs colonne calculée ; SUM, SUMX, DISTINCTCOUNT, DIVIDE, CALCULATE, FILTER ; contexte de ligne et de filtre ; time intelligence ; KPI ; pages ; segments ; drill-through ; tooltips ; accessibilité ; performance ; validation ; RLS et limites.",
        "workflow": "Créer les mesures de revenu, factures et panier moyen ; ajouter les mesures temporelles avec calendrier ; concevoir pages Executive, Tendances et Produits ; relier les filtres ; tester les totaux ; documenter source et période ; présenter les conclusions.",
        "example": "Revenue := SUMX(FactSales, FactSales[Quantity] * FactSales[UnitPrice]). Average Basket := DIVIDE([Revenue],[Invoices]). Les mesures réagissent au contexte de filtre, contrairement à une valeur figée.",
        "lab": "Livrer un rapport de trois pages avec six mesures DAX, filtres fonctionnels, page de qualité et une présentation de cinq minutes.",
        "challenge": "Ne pas comparer directement ventes historiques UK et indicateurs marocains sans méthode ; vérifier les totaux après filtres ; expliquer le contexte de calcul.",
        "correction": "Les chiffres sont rapprochés de la source ; les interactions sont cohérentes ; chaque graphique répond à une question et chaque recommandation cite une preuve et une limite.",
        "deliverable": "Fichier PBIX, dictionnaire KPI, note de méthode et restitution orale avec trois constats, deux limites et une recommandation.",
        "notes": "Montrer la différence entre colonne et mesure avec le même calcul dans deux contextes."
      }
    ]
  }
].map((m:ModuleSeed)=>({...m,lessons:m.lessons.map(s=>({...s,image:m.image,slides:buildSlides(s,m.image)}))}))
