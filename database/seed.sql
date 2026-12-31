-- Initial catalogue seed for the two instructor-led 12-week courses.
-- Run after database/schema.sql. Content blocks and full lesson copy are authored
-- in later reviewed migrations; this file seeds only curriculum structure and sources.

INSERT INTO courses (slug, title, description, language, duration_months, weekly_sessions, total_sessions, status)
VALUES
('data-analyst', 'Data Analyst', 'Formation pratique de 12 semaines couvrant Excel, Google Sheets, SQL, Python et Power BI.', 'fr', 3, 1, 12, 'draft'),
('office', 'Bureautique Professionnelle', 'Formation pratique de 12 semaines couvrant Windows, Word, Excel, PowerPoint et Access.', 'fr', 3, 1, 12, 'draft')
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  duration_months = EXCLUDED.duration_months,
  weekly_sessions = EXCLUDED.weekly_sessions,
  total_sessions = EXCLUDED.total_sessions,
  updated_at = now();

INSERT INTO modules (course_id, slug, title, description, position)
SELECT c.id, v.slug, v.title, v.description, v.position
FROM courses c
JOIN (VALUES
  ('data-analyst','excel','Excel for Data Analysis','Analyse, nettoyage, formules, tableaux croisés et tableaux de bord.',1),
  ('data-analyst','sheets','Google Sheets','Analyse collaborative, fonctions avancées et automatisation.',2),
  ('data-analyst','sql','SQL for Data Analysis','Interroger et analyser une base relationnelle.',3),
  ('data-analyst','python','Python for Data Analysis','Pandas, NumPy, nettoyage, exploration et visualisation.',4),
  ('data-analyst','power-bi','Power BI','Préparation, modélisation, DAX et reporting décisionnel.',5),
  ('office','windows','Windows & IT Fundamentals','Maîtriser l’environnement informatique et la gestion des fichiers.',1),
  ('office','word','Microsoft Word','Créer des documents administratifs et rapports professionnels.',2),
  ('office','excel','Microsoft Excel','Gérer, calculer, analyser et présenter des données.',3),
  ('office','powerpoint','Microsoft PowerPoint','Concevoir et présenter des supports professionnels.',4),
  ('office','access','Microsoft Access','Créer une base relationnelle avec formulaires et rapports.',5)
) AS v(course_slug, slug, title, description, position) ON c.slug = v.course_slug
ON CONFLICT (course_id, slug) DO UPDATE SET
  title = EXCLUDED.title, description = EXCLUDED.description, position = EXCLUDED.position;

INSERT INTO sessions (module_id, session_number, title, summary, learning_objectives, status)
SELECT m.id, v.session_number, v.title, v.summary, v.objectives::jsonb, 'draft'
FROM modules m
JOIN courses c ON c.id = m.course_id
JOIN (VALUES
  ('data-analyst','excel',1,'Excel : démarche analytique et préparation des données','Découvrir le rôle de l’analyste et structurer un jeu de transactions réel.','["Comprendre le cycle d’analyse","Identifier les types de données","Explorer le fichier UCI Online Retail"]'),
  ('data-analyst','excel',2,'Excel : formules, KPI et tableau de bord','Nettoyer les données et calculer des indicateurs commerciaux.','["Utiliser les références et fonctions","Traiter les valeurs manquantes et doublons","Calculer des indicateurs vérifiables"]'),
  ('data-analyst','sheets',3,'Google Sheets : analyse collaborative et fonctions dynamiques','Analyser les ventes et construire un tableau de bord.','["Créer des tableaux croisés dynamiques","Choisir des visualisations adaptées","Présenter des conclusions sourcées"]'),
  ('data-analyst','sql',4,'SQL : modèle relationnel et requêtes fondamentales','Importer et analyser des indicateurs sociaux marocains.','["Importer un fichier XLSX réel","Utiliser QUERY et FILTER","Partager un rapport collaboratif"]'),
  ('data-analyst','sql',5,'SQL : jointures, agrégations et analyses métier','Interroger les transactions et comprendre le modèle relationnel.','["Comprendre tables et clés","Écrire SELECT et WHERE","Agrégations et GROUP BY"]'),
  ('data-analyst','python',6,'Python : environnement, syntaxe et notebooks','Relier les tables et répondre à des questions métier.','["Construire des JOIN","Utiliser CTE et sous-requêtes","Analyser les ventes par client et produit"]'),
  ('data-analyst','python',7,'Pandas : nettoyage, transformation et préparation','Préparer l’environnement et manipuler les fichiers de données.','["Utiliser Jupyter","Lire CSV et Excel","Écrire fonctions et traitements simples"]'),
  ('data-analyst','python',8,'Analyse exploratoire, statistiques et visualisation Python','Préparer et transformer un jeu de données réel.','["Manipuler DataFrames","Nettoyer les valeurs manquantes","Fusionner et agréger des données"]'),
  ('data-analyst','power-bi',9,'Power BI : connexion et préparation avec Power Query','Explorer les tendances, anomalies et relations.','["Calculer statistiques descriptives","Détecter valeurs atypiques","Créer et interpréter graphiques"]'),
  ('data-analyst','power-bi',10,'Modèle en étoile et relations analytiques','Importer et transformer plusieurs sources.','["Importer Excel et CSV","Transformer dans Power Query","Documenter les transformations"]'),
  ('data-analyst','power-bi',11,'DAX : mesures, contexte et indicateurs','Construire un modèle analytique et ses mesures.','["Créer modèle en étoile","Définir relations","Créer mesures DAX et KPI"]'),
  ('data-analyst','power-bi',12,'Projet final : dashboard décisionnel et storytelling','Présenter une analyse complète et ses limites.','["Construire un rapport interactif","Valider les chiffres","Présenter des recommandations appuyées par les données"]'),
  ('office','windows',1,'Windows : environnement et gestion des fichiers','Organiser un environnement de travail et gérer les fichiers.','["Comprendre fichiers et extensions","Organiser dossiers et sauvegardes","Utiliser les outils Windows"]'),
  ('office','word',3,'Word : créer des documents professionnels','Créer des documents professionnels structurés.','["Mettre en forme textes et paragraphes","Gérer pages, tableaux et images","Exporter et imprimer un document"]'),
  ('office','word',4,'Word avancé : rapports longs et publipostage','Créer des rapports longs et automatiser la correspondance.','["Utiliser styles et table des matières","Créer publipostage","Gérer révisions et modèles"]'),
  ('office','excel',5,'Excel : structurer les données et maîtriser les bases','Structurer des données et utiliser les calculs essentiels.','["Créer tableaux structurés","Utiliser références de cellules","Construire formules de base"]'),
  ('office','excel',6,'Excel : formules et fonctions professionnelles','Automatiser les calculs avec des fonctions adaptées.','["Utiliser fonctions logiques","Effectuer recherches et correspondances","Traiter texte et dates"]'),
  ('office','excel',7,'Excel avancé : TCD, graphiques et tableau de bord','Nettoyer, filtrer et analyser des données réelles.','["Valider et nettoyer données","Créer tableaux croisés dynamiques","Interpréter résultats"]'),
  ('office','powerpoint',8,'PowerPoint : structurer et concevoir une présentation','Créer un tableau de bord de suivi professionnel.','["Calculer KPI","Créer graphiques interactifs","Actualiser un rapport avec Power Query"]'),
  ('office','powerpoint',8,'PowerPoint : structurer et concevoir une présentation','Concevoir une présentation claire à partir de données sourcées.','["Structurer un récit","Utiliser thèmes et masques","Créer graphiques et visuels lisibles"]'),
  ('office','powerpoint',9,'PowerPoint avancé : masques, médias et présentation','Préparer une présentation professionnelle et la présenter.','["Utiliser animations avec sobriété","Créer navigation et médias","Exporter et présenter un support"]'),
  ('office','access',10,'Access : modéliser une base relationnelle','Concevoir une base relationnelle à partir de transactions réelles.','["Créer tables et champs","Définir clés primaires et étrangères","Établir relations et intégrité"]'),
  ('office','access',11,'Access : tables, requêtes SQL et formulaires','Interroger la base et créer des interfaces de saisie.','["Créer requêtes de sélection","Filtrer et calculer","Construire formulaires et sous-formulaires"]'),
  ('office','access',12,'Access : états, automatisation et projet intégré','Produire des rapports et finaliser une application de gestion.','["Créer rapports groupés","Automatiser tâches simples","Tester et documenter la base"]')
) AS v(course_slug, module_slug, session_number, title, summary, objectives)
ON c.slug = v.course_slug AND m.slug = v.module_slug
ON CONFLICT (module_id, session_number) DO UPDATE SET
  title = EXCLUDED.title, summary = EXCLUDED.summary, learning_objectives = EXCLUDED.learning_objectives;

INSERT INTO datasets (
  slug, title, publisher, canonical_url, doi, licence_name, licence_url,
  attribution_text, description, geography, coverage_start, coverage_end,
  update_frequency, format, source_metadata, verification_status, last_verified_at
)
VALUES
(
  'uci-online-retail',
  'Online Retail',
  'UCI Machine Learning Repository',
  'https://archive.ics.uci.edu/dataset/352/online+retail',
  '10.24432/C5BW33',
  'Creative Commons Attribution 4.0 International (CC BY 4.0)',
  'https://creativecommons.org/licenses/by/4.0/',
  'Chen, D. (2015). Online Retail [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5BW33',
  'Transaction-line data for a UK-based online retailer; 541,909 records covering 2010-12-01 through 2011-12-09. Includes cancellations and data-quality issues suitable for teaching.',
  'United Kingdom and customer countries',
  '2010-12-01',
  '2011-12-09',
  'Historical fixed dataset',
  'XLSX',
  '{"rows":541909,"variables":8,"fields":["InvoiceNo","StockCode","Description","Quantity","InvoiceDate","UnitPrice","CustomerID","Country"],"notes":"Historical UK retail data; not Moroccan or current. Preserve missing values, duplicates, cancellations and negative quantities for data-quality lessons."}'::jsonb,
  'verified',
  CURRENT_DATE
),
(
  'mef-social-indicators',
  'Indicateurs sociaux',
  'Ministère de l''Économie et des Finances — Maroc',
  'https://data.gov.ma/data/fr/dataset/indicateurs-sociaux-2012-2024',
  NULL,
  'Open Data Commons Open Database License (ODbL)',
  'https://opendatacommons.org/licenses/odbl/1-0/',
  'Ministère de l''Économie et des Finances, Royaume du Maroc, Indicateurs sociaux; cite the exact resource file and version.',
  'Annual national indicators covering demography, education, employment and wages, health, living standards and basic equipment. Confirm the exact resource period and filename when downloading.',
  'Morocco — national',
  '2012-01-01',
  '2024-12-31',
  'Annual',
  'XLSX',
  '{"resource_languages":["fr","ar"],"catalogue_period":"2012-2024","resource_note":"The catalogue also lists 2025-labelled XLSX resources; verify each selected resource metadata before use."}'::jsonb,
  'needs_review',
  NULL
),
(
  'hcp-statistical-databases',
  'Bases de données statistiques et RGPH',
  'Haut-Commissariat au Plan — Maroc',
  'https://www.hcp.ma/Bases-de-donnees_r631.html',
  NULL,
  NULL,
  NULL,
  'Haut-Commissariat au Plan, Royaume du Maroc; cite exact database/table/report title, extraction date and URL.',
  'Public statistical databases including BDS, regional BDS and aggregated RGPH results; downloadable Excel outputs are available from interactive databases.',
  'Morocco — national and regional',
  NULL,
  NULL,
  'Varies by indicator',
  'XLSX / web tables',
  '{"access_note":"Verify terms for each resource. RGPH 2024 individual microdata are not publicly downloadable; use public aggregated results only."}'::jsonb,
  'needs_review',
  NULL
),
(
  'world-bank-wdi-morocco',
  'World Development Indicators — Morocco',
  'World Bank',
  'https://data.worldbank.org/country/ma',
  NULL,
  NULL,
  NULL,
  'World Bank, World Development Indicators; cite indicator name and code, country, download date and URL.',
  'Country-level development indicators available for download in CSV, XML and Excel formats.',
  'Morocco',
  NULL,
  NULL,
  'Varies by indicator',
  'CSV / XLSX / XML',
  '{"metadata_note":"Store indicator codes, units, source notes and last-updated dates; verify terms on each indicator page."}'::jsonb,
  'needs_review',
  NULL
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  publisher = EXCLUDED.publisher,
  canonical_url = EXCLUDED.canonical_url,
  licence_name = EXCLUDED.licence_name,
  licence_url = EXCLUDED.licence_url,
  attribution_text = EXCLUDED.attribution_text,
  description = EXCLUDED.description,
  source_metadata = EXCLUDED.source_metadata;

-- Link the real datasets to the sessions where they are used.
INSERT INTO session_datasets (session_id, dataset_id, purpose, notes)
SELECT s.id, d.id, 'classroom_source', 'Use original source data; document any derived extract.'
FROM sessions s
JOIN modules m ON m.id = s.module_id
JOIN courses c ON c.id = m.course_id
JOIN datasets d ON (
  (d.slug = 'uci-online-retail' AND (
    (c.slug = 'data-analyst' AND s.session_number IN (1,2,3,5,6,7,8,9,10,11,12))
    OR (c.slug = 'office' AND s.session_number IN (5,6,7,10,11,12))
  ))
  OR (d.slug = 'mef-social-indicators' AND (
    (c.slug = 'data-analyst' AND s.session_number IN (4,10,12))
    OR (c.slug = 'office' AND s.session_number IN (3,4,8,9))
  ))
  OR (d.slug = 'hcp-statistical-databases' AND (
    (c.slug = 'data-analyst' AND s.session_number IN (7,9,10,12))
    OR (c.slug = 'office' AND s.session_number IN (3,4,8,9))
  ))
  OR (d.slug = 'world-bank-wdi-morocco' AND c.slug = 'data-analyst' AND s.session_number IN (7,9,10,12))
)
ON CONFLICT (session_id, dataset_id, purpose) DO UPDATE SET notes = EXCLUDED.notes;
