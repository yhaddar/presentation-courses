# Real datasets catalogue

Teaching rule: do not present generated/fabricated rows as real-world evidence. Use original source data, preserve provenance, explain limitations, and cite it in every lesson. Any filtered, cleaned or reshaped teaching extract must be labelled as a derived extract of the named source.

## 1. UCI Online Retail

- Publisher: UCI Machine Learning Repository
- Official page: https://archive.ics.uci.edu/dataset/352/online+retail
- DOI: https://doi.org/10.24432/C5BW33
- Licence: Creative Commons Attribution 4.0 International (CC BY 4.0)
- Format: XLSX; importable into Python through ucimlrepo
- Coverage: transactions from 1 December 2010 to 9 December 2011 for a UK-based online retailer
- Size: 541,909 transaction-line records; 8 variables
- Fields: InvoiceNo, StockCode, Description, Quantity, InvoiceDate, UnitPrice, CustomerID, Country
- Real data-quality characteristics: missing CustomerID and Description values, duplicate rows, cancellations (InvoiceNo prefixed with C), and negative quantities. Teach these characteristics; do not silently erase them.
- Attribution: Chen, D. (2015). Online Retail [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5BW33
- Data Analyst use: Excel cleaning/PivotTables; SQL filtering, joins and aggregations; Python/Pandas EDA; Power BI data model and sales dashboard.
- Office use: Excel tables/formulas/charts; Access relational database exercise; Word report and PowerPoint presentation may report findings derived from this dataset.
- Limitation: historical UK retail data, not current Moroccan market data. Never describe it as Moroccan or current.

## 2. Morocco Social Indicators — Ministry of Economy and Finance

- Publisher: Ministère de l'Économie et des Finances (MEF), Morocco
- Official dataset page: https://data.gov.ma/data/fr/dataset/indicateurs-sociaux-2012-2024
- Licence shown on catalogue: Open Data Commons Open Database License (ODbL)
- Format: XLSX, French and Arabic resources
- Coverage: national social indicators including demography, education and training, employment and wages, health, living standards and basic equipment; catalogue describes 2012–2024 coverage and lists 2025 resource files.
- Frequency / geography: annual / national
- Data Analyst use: spreadsheet cleaning, time-series comparisons, charting, dashboard storytelling and comparisons of social indicators.
- Office use: Excel charts; Word report with sourced tables; PowerPoint presentation based on Moroccan indicators.
- Attribution: Ministère de l'Économie et des Finances, Royaume du Maroc, Indicateurs sociaux (cite the exact downloaded resource and its version/date).
- Acquisition note: record the exact XLSX resource name, download date and source-page metadata. Respect ODbL attribution/share-alike requirements.

## 3. HCP statistical databases and RGPH

- Publisher: Haut-Commissariat au Plan (HCP), Morocco
- Official database directory: https://www.hcp.ma/Bases-de-donnees_r631.html
- Available resources: Base de données statistiques (BDS), BDS régionales, RGPH 2024 interactive results, RGPH 2014, national accounts and other statistical databases.
- Formats: HCP states that its interactive databases allow indicator selection, cross-tabulation and Excel downloads.
- Data Analyst use: Moroccan regional indicators, demographic analysis, regional comparisons and data storytelling.
- Office use: Excel analysis, Word reports and PowerPoint presentations using official Moroccan statistics.
- Licence / access note: verify terms attached to each specific resource before redistributing a downloaded file. RGPH 2024 individual microdata are not publicly downloadable; use public aggregated results only.
- Attribution: Haut-Commissariat au Plan, Royaume du Maroc, exact database/table/report title, extraction date and URL.

## 4. World Bank — World Development Indicators (Morocco)

- Publisher: World Bank
- Morocco data page: https://data.worldbank.org/country/ma
- DataBank: https://databank.worldbank.org/reports.aspx?country=MAR&source=2
- Formats: CSV, XML and Excel downloads are available.
- Data Analyst use: importing external data, time-series comparisons, international benchmarking, charts and Power BI.
- Licence note: check the specific indicator metadata and terms on the download page; retain indicator codes, units, source notes and last-updated date.
- Attribution: World Bank, World Development Indicators, indicator name and code, country/coverage, download date and URL.

## Dataset-to-session plan

| Formation | Session(s) | Dataset / source | Teaching use |
|---|---:|---|---|
| Data Analyst | 1–3 | UCI Online Retail | Excel data structure, cleaning, formulas, PivotTables, dashboard |
| Data Analyst | 4 | MEF Social Indicators | Google Sheets import, QUERY/FILTER, collaborative reporting |
| Data Analyst | 5–6 | UCI Online Retail | SQL schema, joins, aggregation, business questions |
| Data Analyst | 7–9 | UCI Online Retail + World Bank / HCP | Python files, Pandas, cleaning, EDA and visualisation |
| Data Analyst | 10–12 | UCI Online Retail + MEF/HCP | Power Query, modelling, DAX, KPI dashboard and final presentation |
| Office | 1 | Actual operating-system files and official documentation | Windows file management; no fabricated statistical claims |
| Office | 2–3 | MEF/HCP published indicators and source documents | Word letters, structured reports, tables, references and mail merge |
| Office | 4–7 | UCI Online Retail + MEF Social Indicators | Excel formulas, cleaning, analysis, PivotTables and dashboard |
| Office | 8–9 | Findings derived from the above official datasets | PowerPoint statistical/business presentation with source citations |
| Office | 10–12 | Normalised tables derived from UCI Online Retail | Access tables, relationships, queries, forms and reports |

## Data acquisition and classroom integrity checklist

For every acquired file, record:
1. Original publisher and canonical source URL.
2. Exact resource title / filename and version.
3. Download date and source publication/update date.
4. Licence and required attribution.
5. Geography, time coverage, unit of measurement and granularity.
6. Original row/column count and file checksum.
7. Transformations performed, with reproducible script or documented steps.
8. Known limitations, missing values, outliers and definitions.
9. A clear label distinguishing the original source from a derived teaching extract.

Do not fabricate missing values, customer names, companies, transactions or outcomes. If a lesson needs a simplified subset, filter actual source rows and label it "extrait pédagogique dérivé de [source]". If a concept genuinely requires fictional data, obtain instructor approval and label it "données fictives — démonstration", never "real data".
