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
  ('data-analyst','excel',1,'Excel : démarche analytique et préparation des données','Découvrir le rôle de l’analyste et structurer un jeu de transactions réel.','["Cycle d’analyse","Types de données","Dataset Online Retail"]'),
  ('data-analyst','excel',2,'Excel : formules, KPI et tableau de bord','Nettoyer les données et calculer des indicateurs commerciaux.','["Formules fiables","KPI et TCD","Dashboard actualisable"]'),
  ('data-analyst','sheets',3,'Google Sheets : analyse collaborative','Analyser un fichier public et partager une synthèse.','["Ressource officielle","QUERY et FILTER","Droits et protections"]'),
  ('data-analyst','sql',4,'SQL : modèle relationnel et requêtes fondamentales','Interroger les transactions et comprendre le modèle relationnel.','["Tables et clés","SELECT et WHERE","NULL et filtres"]'),
  ('data-analyst','sql',5,'SQL : jointures, agrégations et analyses métier','Combiner les tables et produire des analyses métier.','["JOIN et cardinalités","GROUP BY et HAVING","CTE et fenêtres"]'),
  ('data-analyst','python',6,'Python : environnement, syntaxe et notebooks','Préparer un environnement reproductible et manipuler des fichiers.','["Jupyter et venv","Types et fonctions","Lecture CSV/Excel"]'),
  ('data-analyst','python',7,'Pandas : nettoyage et préparation','Nettoyer un dataset en conservant la traçabilité.','["DataFrame et dtypes","Valeurs manquantes","Groupby et merge"]'),
  ('data-analyst','python',8,'Analyse exploratoire et visualisation Python','Explorer distributions, tendances et anomalies.','["Statistiques descriptives","Matplotlib et Seaborn","Interprétation et limites"]'),
  ('data-analyst','power-bi',9,'Power BI : connexion et Power Query','Importer et transformer les sources de façon reproductible.','["Connecteurs et types","Étapes appliquées","Combiner et actualiser"]'),
  ('data-analyst','power-bi',10,'Modèle en étoile et relations analytiques','Concevoir un modèle analytique fiable.','["Faits et dimensions","Clés et cardinalités","Table calendrier"]'),
  ('data-analyst','power-bi',11,'DAX : mesures et contexte','Calculer des KPI qui réagissent aux filtres.','["Mesures et colonnes","CALCULATE et DIVIDE","Time intelligence"]'),
  ('data-analyst','power-bi',12,'Projet final : dashboard et storytelling','Présenter une analyse vérifiable à un décideur.','["Rapport interactif","Contrôle des chiffres","Recommandations et limites"]'),
  ('office','windows',1,'Windows : environnement et gestion des fichiers','Maîtriser le poste et organiser l’information.','["Explorateur et chemins","Extensions et formats","Organisation et recherche"]'),
  ('office','windows',2,'Windows : sécurité, maintenance et productivité','Protéger les comptes, sauvegarder et résoudre les incidents.','["Sécurité et phishing","Sauvegarde 3-2-1","Maintenance"]'),
  ('office','word',3,'Word : créer des documents professionnels','Créer des documents administratifs structurés.','["Mise en page et styles","Tableaux et images","PDF et impression"]'),
  ('office','word',4,'Word avancé : rapports longs et publipostage','Automatiser rapports et courriers personnalisés.','["Sommaire automatique","Révision et références","Publipostage"]'),
  ('office','excel',5,'Excel : structurer les données et maîtriser les bases','Créer des tableaux cohérents et fiables.','["Types et références","Tableaux structurés","Validation et filtres"]'),
  ('office','excel',6,'Excel : formules et fonctions professionnelles','Automatiser calculs, recherches et contrôles.','["Fonctions logiques","Agrégations conditionnelles","RECHERCHEX et dates"]'),
  ('office','excel',7,'Excel avancé : TCD et tableau de bord','Construire un reporting interactif.','["TCD et segments","Graphiques et KPI","Power Query"]'),
  ('office','powerpoint',8,'PowerPoint : structurer et concevoir une présentation','Transformer un rapport en récit visuel.','["Audience et storytelling","Hiérarchie visuelle","Graphiques sourcés"]'),
  ('office','powerpoint',9,'PowerPoint avancé : masques et présentation','Créer un modèle cohérent et présenter avec maîtrise.','["Masques et dispositions","Médias et animations","Mode Présentateur"]'),
  ('office','access',10,'Access : modéliser une base relationnelle','Concevoir une base qui évite répétitions et incohérences.','["Tables et champs","Clés et relations","Normalisation"]'),
  ('office','access',11,'Access : requêtes SQL et formulaires','Interroger la base et créer une interface de saisie.','["SELECT et JOIN","Requêtes paramétrées","Formulaires"]'),
  ('office','access',12,'Access : états et projet intégré','Finaliser une application de gestion maintenable.','["États et totaux","Automatisation simple","Sauvegarde et documentation"]')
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
    (c.slug = 'data-analyst' AND s.session_number IN (1,2,4,5,6,7,8,9,10,11,12))
    OR (c.slug = 'office' AND s.session_number IN (5,6,7,10,11,12))
  ))
  OR (d.slug = 'mef-social-indicators' AND (
    (c.slug = 'data-analyst' AND s.session_number IN (3,9,10,12))
    OR (c.slug = 'office' AND s.session_number IN (3,4,8,9))
  ))
  OR (d.slug = 'hcp-statistical-databases' AND (
    (c.slug = 'data-analyst' AND s.session_number IN (7,9,10,12))
    OR (c.slug = 'office' AND s.session_number IN (3,4,8,9))
  ))
  OR (d.slug = 'world-bank-wdi-morocco' AND c.slug = 'data-analyst' AND s.session_number IN (7,9,10,12))
)
ON CONFLICT (session_id, dataset_id, purpose) DO UPDATE SET notes = EXCLUDED.notes;
