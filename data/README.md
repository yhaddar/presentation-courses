# Teaching data

Raw teaching datasets are not committed to Git. Acquire them from their publishers and keep the original source files under data/raw/.

## UCI Online Retail

Run from the repository root:

```bash
python -m pip install ucimlrepo pandas openpyxl
python scripts/acquire_uci_online_retail.py
```

The script retrieves UCI dataset 352 and writes CSV/XLSX exports plus a provenance manifest containing the source, CC BY 4.0 attribution, download timestamp, row/column metadata and SHA-256 checksums. It does not clean, filter, deduplicate or fabricate records.

The exported files are re-serialised copies of the source table, not byte-identical copies of the original workbook. The official source page remains the canonical reference:
https://archive.ics.uci.edu/dataset/352/online+retail

Do not remove cancellations, negative quantities, duplicates or missing values before the relevant data-quality lesson. Teach students what those records mean and document every transformation in a separate cleaned output.
