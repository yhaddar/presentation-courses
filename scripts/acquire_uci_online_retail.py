#!/usr/bin/env python3
"""Acquire the real UCI Online Retail dataset without inventing or altering rows.

Install:
  python -m pip install ucimlrepo pandas openpyxl

Run from the repository root:
  python scripts/acquire_uci_online_retail.py

Outputs are written to data/raw/uci-online-retail/ and are intentionally git-ignored.
The exported CSV/XLSX preserve the source table values but are re-serialised exports,
not byte-identical copies of UCI's downloadable workbook.
"""
from __future__ import annotations

import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path

import pandas as pd
from ucimlrepo import fetch_ucirepo

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "raw" / "uci-online-retail"
SOURCE_URL = "https://archive.ics.uci.edu/dataset/352/online+retail"
DOI = "https://doi.org/10.24432/C5BW33"
ATTRIBUTION = (
    "Chen, D. (2015). Online Retail [Dataset]. UCI Machine Learning Repository. "
    "https://doi.org/10.24432/C5BW33"
)


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    dataset = fetch_ucirepo(id=352)

    features = dataset.data.features
    targets = dataset.data.targets
    if targets is not None and not targets.empty:
        frame = pd.concat([features, targets], axis=1)
    else:
        frame = features.copy()

    # No cleaning, filtering, deduplication, type coercion or row fabrication here.
    csv_path = OUT / "online-retail-uci-source-export.csv"
    xlsx_path = OUT / "online-retail-uci-source-export.xlsx"
    frame.to_csv(csv_path, index=False, encoding="utf-8-sig")
    frame.to_excel(xlsx_path, index=False, engine="openpyxl")

    manifest = {
        "dataset": "Online Retail",
        "publisher": "UCI Machine Learning Repository",
        "source_url": SOURCE_URL,
        "doi": DOI,
        "license": "CC BY 4.0",
        "license_url": "https://creativecommons.org/licenses/by/4.0/",
        "attribution": ATTRIBUTION,
        "downloaded_at_utc": datetime.now(timezone.utc).isoformat(),
        "source_period": "2010-12-01 to 2011-12-09",
        "geography": "UK-based online retailer; customers in multiple countries",
        "rows": int(len(frame)),
        "columns": list(frame.columns),
        "column_count": int(len(frame.columns)),
        "transformations": [
            "Fetched through the UCI ucimlrepo package (dataset id 352).",
            "No row filtering, cleaning, deduplication or fabricated records.",
            "CSV and XLSX are re-serialised exports; they are not byte-identical to the original UCI workbook."
        ],
        "files": {
            csv_path.name: {"sha256": sha256(csv_path), "bytes": csv_path.stat().st_size},
            xlsx_path.name: {"sha256": sha256(xlsx_path), "bytes": xlsx_path.stat().st_size}
        }
    }
    (OUT / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8"
    )
    print(f"Saved {len(frame):,} source rows to {OUT}")
    print(f"CSV SHA-256:  {manifest['files'][csv_path.name]['sha256']}")
    print(f"XLSX SHA-256: {manifest['files'][xlsx_path.name]['sha256']}")


if __name__ == "__main__":
    main()
